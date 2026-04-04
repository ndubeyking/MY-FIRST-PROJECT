// ===========================
// Cognitive Testing Platform App
// ===========================

const App = {
    state: {
        currentScreen: 'home',
        currentTest: null,
        currentQuestion: 0,
        answers: {},
        results: [],
        isProvider: false,
        patients: [],
        darkMode: localStorage.getItem('darkMode') === 'true' || false
    },

    // Initialize App
    init() {
        this.loadData();
        this.setupEventListeners();
        this.applyDarkMode();
        this.showScreen('home');
    },

    // Event Listeners
    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const screen = e.target.dataset.screen;
                this.showScreen(screen);
            });
        });

        // Home Screen
        document.getElementById('startTestBtn')?.addEventListener('click', () => {
            this.showScreen('take-test');
        });

        // Test Selection
        document.querySelectorAll('.test-option').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const testType = e.currentTarget.dataset.test;
                this.startTest(testType);
            });
        });

        // Results Navigation
        document.getElementById('goToTestBtn')?.addEventListener('click', () => {
            this.showScreen('take-test');
        });

        // Theme Toggle
        document.getElementById('toggleTheme')?.addEventListener('click', () => {
            this.toggleDarkMode();
        });

        // User Menu
        document.getElementById('userMenuBtn')?.addEventListener('click', (e) => {
            const menu = document.getElementById('userMenu');
            menu.classList.toggle('active');
            e.stopPropagation();
        });

        document.addEventListener('click', (e) => {
            if (!e.target.closest('.header-actions')) {
                document.getElementById('userMenu')?.classList.remove('active');
            }
        });

        // Menu Actions
        document.getElementById('loginBtn')?.addEventListener('click', () => {
            this.loginAsProvider();
        });

        document.getElementById('logoutBtn')?.addEventListener('click', () => {
            this.logout();
        });

        document.getElementById('clearDataBtn')?.addEventListener('click', () => {
            if (confirm('Are you sure you want to clear all data? This cannot be undone.')) {
                localStorage.clear();
                this.state.results = [];
                this.state.answers = {};
                this.showScreen('home');
            }
        });

        document.getElementById('exportDataBtn')?.addEventListener('click', () => {
            this.exportResults();
        });

        // Modal Close
        document.querySelectorAll('.modal-close').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.currentTarget.closest('.modal').classList.remove('active');
            });
        });

        // Provider Tabs
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const tabName = e.target.dataset.tab;
                this.switchTab(tabName);
            });
        });

        document.getElementById('addPatientBtn')?.addEventListener('click', () => {
            this.showAddPatientModal();
        });
    },

    // Screen Management
    showScreen(screenName) {
        // Update nav buttons
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.screen === screenName);
        });

        // Update screens
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });

        const screen = document.getElementById(screenName);
        if (screen) {
            screen.classList.add('active');
            this.state.currentScreen = screenName;

            // Render screen-specific content
            if (screenName === 'results') {
                this.renderResults();
            } else if (screenName === 'provider') {
                this.renderProviderPortal();
            }
        }
    },

    // Test Management
    startTest(testType) {
        const test = TestConfig.getTest(testType);
        if (!test) return;

        this.state.currentTest = testType;
        this.state.currentQuestion = 0;
        this.state.answers = {};

        // Close test selector
        document.querySelector('.test-selector').style.display = 'none';
        document.getElementById('testContent').style.display = 'block';

        this.renderTestContent();
    },

    renderTestContent() {
        const test = TestConfig.getTest(this.state.currentTest);
        const testContent = document.getElementById('testContent');
        const questions = test.questions;
        const totalQuestions = questions.length;
        const currentQ = this.state.currentQuestion;

        let html = `
            <div class="test-header">
                <h2>${test.name}</h2>
                <p class="test-instructions">${test.questions[0]?.instruction || ''}</p>
            </div>

            <div class="test-progress">
                <span>Question ${currentQ + 1} of ${totalQuestions}</span>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${((currentQ + 1) / totalQuestions) * 100}%"></div>
                </div>
            </div>

            <div class="test-questions">
        `;

        const question = questions[currentQ];
        html += this.renderQuestion(question, currentQ);

        html += `
            </div>

            <div style="display: flex; gap: var(--spacing-md); margin-top: var(--spacing-xl);">
                <button class="btn-secondary" id="prevBtn" ${currentQ === 0 ? 'disabled' : ''}>
                    ← Previous
                </button>
                <button class="btn-primary" id="nextBtn" style="flex: 1;">
                    ${currentQ === totalQuestions - 1 ? 'Finish Test' : 'Next →'}
                </button>
            </div>
        `;

        testContent.innerHTML = html;

        // Event listeners for navigation
        document.getElementById('prevBtn')?.addEventListener('click', () => this.previousQuestion());
        document.getElementById('nextBtn')?.addEventListener('click', () => this.nextQuestion());
    },

    renderQuestion(question, index) {
        const answered = this.state.answers[question.id];
        let html = `<div class="question">`;

        if (question.questionText) {
            html += `<div class="question-label">${question.questionText}</div>`;
        }

        switch (question.type) {
            case 'info':
                html += `<p class="question-text" style="font-size: var(--font-size-lg); padding: var(--spacing-lg); background: var(--gray-light); border-radius: var(--border-radius);">📌 ${question.questionText}</p>`;
                break;

            case 'select':
                html += `<select id="q-${question.id}" class="text-input" style="padding: var(--spacing-md);">
                    <option value="">-- Select an option --</option>
                    ${question.options.map(opt => `
                        <option value="${opt}" ${answered === opt ? 'selected' : ''}>${opt}</option>
                    `).join('')}
                </select>`;
                this.state.answers[question.id] = answered || null;
                setTimeout(() => {
                    document.getElementById(`q-${question.id}`)?.addEventListener('change', (e) => {
                        this.state.answers[question.id] = e.target.value;
                    });
                }, 0);
                break;

            case 'text':
                html += `<input type="text" id="q-${question.id}" class="text-input" placeholder="Type your answer..." value="${answered || ''}">`;
                setTimeout(() => {
                    document.getElementById(`q-${question.id}`)?.addEventListener('input', (e) => {
                        this.state.answers[question.id] = e.target.value;
                    });
                }, 0);
                break;

            case 'textarea':
                html += `<textarea id="q-${question.id}" class="text-input" placeholder="Type your answer..." rows="4" style="resize: vertical; padding: var(--spacing-md);">${answered || ''}</textarea>`;
                setTimeout(() => {
                    document.getElementById(`q-${question.id}`)?.addEventListener('input', (e) => {
                        this.state.answers[question.id] = e.target.value;
                    });
                }, 0);
                break;

            case 'recall':
                html += `<div class="options" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: var(--spacing-md);">`;
                question.words.forEach(word => {
                    const isRecalled = answered?.includes(word);
                    html += `
                        <label style="display: flex; align-items: center; gap: var(--spacing-md); padding: var(--spacing-md); border: 2px solid ${isRecalled ? 'var(--success-color)' : 'var(--gray-medium)'}; border-radius: var(--border-radius); cursor: pointer; transition: var(--transition);">
                            <input type="checkbox" value="${word}" class="recall-check" ${isRecalled ? 'checked' : ''}>
                            <span style="font-size: var(--font-size-lg); font-weight: 600;">${word}</span>
                        </label>
                    `;
                });
                html += `</div>`;
                setTimeout(() => {
                    document.querySelectorAll('.recall-check').forEach(check => {
                        check.addEventListener('change', () => {
                            const recalled = Array.from(document.querySelectorAll('.recall-check:checked')).map(c => c.value);
                            this.state.answers[question.id] = recalled;
                        });
                    });
                }, 0);
                break;

            case 'clock-drawing':
            case 'drawing':
                html += `
                    <div style="text-align: center; margin: var(--spacing-lg) 0;">
                        <canvas id="canvas-${question.id}" class="clock-canvas"></canvas>
                    </div>
                    <p style="text-align: center; font-size: var(--font-size-sm); color: var(--gray-dark); margin-top: var(--spacing-md);">Drawing saved automatically</p>
                `;
                setTimeout(() => {
                    this.setupCanvas(`canvas-${question.id}`, question.id);
                }, 0);
                break;

            case 'serial':
                html += `
                    <div style="padding: var(--spacing-lg); background: var(--gray-light); border-radius: var(--border-radius); margin: var(--spacing-md) 0;">
                        <p style="font-size: var(--font-size-base); margin-bottom: var(--spacing-md);">Start from 100 and subtract 7:</p>
                        <p style="font-size: var(--font-size-lg); font-weight: 600;">100 <span id="serial-display">→ ? → ? → ? → ?</span></p>
                    </div>
                    <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: var(--spacing-md); margin: var(--spacing-lg) 0;">
                        ${[1, 2, 3, 4, 5].map(i => `
                            <input type="number" id="serial-${i}" class="text-input serial-input" placeholder="Step ${i}" value="${answered?.[i-1] || ''}">
                        `).join('')}
                    </div>
                `;
                setTimeout(() => {
                    document.querySelectorAll('.serial-input').forEach((input, i) => {
                        input.addEventListener('change', () => {
                            const serial = Array.from(document.querySelectorAll('.serial-input')).map(s => s.value);
                            this.state.answers[question.id] = serial;
                        });
                    });
                }, 0);
                break;

            case 'checkbox':
            case 'multiselect':
                html += `<div class="options">`;
                (question.steps || question.options || []).forEach((item, i) => {
                    const isChecked = answered?.includes(item);
                    html += `
                        <label class="option">
                            <input type="checkbox" value="${item}" class="multi-check" ${isChecked ? 'checked' : ''}>
                            <span>${item}</span>
                        </label>
                    `;
                });
                html += `</div>`;
                setTimeout(() => {
                    document.querySelectorAll('.multi-check').forEach(check => {
                        check.addEventListener('change', () => {
                            const checked = Array.from(document.querySelectorAll('.multi-check:checked')).map(c => c.value);
                            this.state.answers[question.id] = checked;
                        });
                    });
                }, 0);
                break;
        }

        html += `</div>`;
        return html;
    },

    setupCanvas(canvasId, questionId) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let isDrawing = false;
        let lastX = 0, lastY = 0;

        // Set canvas size
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;

        // Draw grid for clock if needed
        if (questionId.includes('clock')) {
            ctx.beginPath();
            ctx.arc(canvas.width / 2, canvas.height / 2, 80, 0, 2 * Math.PI);
            ctx.strokeStyle = '#ccc';
            ctx.lineWidth = 2;
            ctx.stroke();

            // Draw numbers
            ctx.font = '16px Arial';
            ctx.fillStyle = '#000';
            ctx.textAlign = 'center';
            const numbers = [12, 3, 6, 9];
            numbers.forEach((num, i) => {
                const angle = (i * 90 - 90) * Math.PI / 180;
                const x = canvas.width / 2 + 70 * Math.cos(angle);
                const y = canvas.height / 2 + 70 * Math.sin(angle);
                ctx.fillText(num, x, y + 5);
            });
        }

        canvas.addEventListener('mousedown', (e) => {
            isDrawing = true;
            [lastX, lastY] = this.getMousePos(canvas, e);
        });

        canvas.addEventListener('mousemove', (e) => {
            if (!isDrawing) return;
            const [x, y] = this.getMousePos(canvas, e);

            ctx.beginPath();
            ctx.moveTo(lastX, lastY);
            ctx.lineTo(x, y);
            ctx.strokeStyle = '#333';
            ctx.lineWidth = 3;
            ctx.lineCap = 'round';
            ctx.stroke();

            [lastX, lastY] = [x, y];
        });

        canvas.addEventListener('mouseup', () => {
            isDrawing = false;
            this.state.answers[questionId] = true; // Mark as completed
        });

        canvas.addEventListener('mouseleave', () => {
            isDrawing = false;
        });
    },

    getMousePos(canvas, event) {
        const rect = canvas.getBoundingClientRect();
        return [
            event.clientX - rect.left,
            event.clientY - rect.top
        ];
    },

    nextQuestion() {
        const test = TestConfig.getTest(this.state.currentTest);
        if (!test) return;

        if (this.state.currentQuestion < test.questions.length - 1) {
            this.state.currentQuestion++;
            this.renderTestContent();
        } else {
            this.finishTest();
        }
    },

    previousQuestion() {
        if (this.state.currentQuestion > 0) {
            this.state.currentQuestion--;
            this.renderTestContent();
        }
    },

    finishTest() {
        const testType = this.state.currentTest;
        const score = TestConfig.scoreTest(testType, this.state.answers);
        const test = TestConfig.getTest(testType);
        const interpretation = test.interpretation(score);

        // Save result
        const result = {
            id: Date.now(),
            testType,
            testName: test.name,
            score,
            maxScore: test.maxScore,
            date: new Date().toLocaleDateString(),
            interpretation,
            answers: this.state.answers
        };

        this.state.results.push(result);
        this.saveData();

        // Show result modal
        this.showResultModal(result);

        // Reset test
        this.state.currentTest = null;
        this.state.currentQuestion = 0;
        this.state.answers = {};
    },

    showResultModal(result) {
        const modal = document.getElementById('resultModal');
        const body = document.getElementById('resultModalBody');

        const statusColor = result.interpretation.status.includes('Normal') ? 'success' :
                           result.interpretation.status.includes('Mild') ? 'mild' : 'severe';

        let html = `
            <div class="result-display">
                <h2>Test Complete!</h2>
                <div class="score-circle" style="background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));">
                    <div class="score-number">${result.score}</div>
                    <div class="score-total">of ${result.maxScore}</div>
                </div>
                <p style="font-size: var(--font-size-lg); font-weight: 600; color: var(--primary-color);">${result.testName}</p>
                <div class="result-status status-${statusColor}" style="margin: var(--spacing-lg) 0;">
                    <p style="font-weight: 600; margin-bottom: var(--spacing-sm);">${result.interpretation.status}</p>
                    <p>${result.interpretation.interpretation}</p>
                </div>
                <div class="result-details">
                    <h3>Assessment Summary</h3>
                    <div class="detail-item">
                        <span class="detail-label">Score:</span>
                        <span class="detail-value">${result.score}/${result.maxScore}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Date:</span>
                        <span class="detail-value">${result.date}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Assessment:</span>
                        <span class="detail-value">${result.interpretation.details}</span>
                    </div>
                </div>
                <div style="display: flex; gap: var(--spacing-md); margin-top: var(--spacing-xl); flex-wrap: wrap;">
                    <button class="btn-primary" id="shareBtn" style="flex: 1; min-width: 140px;">📤 Share with Doctor</button>
                    <button class="btn-primary" id="medicationBtn" style="flex: 1; min-width: 140px; background: var(--secondary-color);">💊 View Recommendations</button>
                    <button class="btn-secondary" id="viewResultsBtn" style="flex: 1; min-width: 140px;">📊 All Results</button>
                    <button class="btn-secondary" id="newTestBtn" style="flex: 1; min-width: 140px;">➕ New Test</button>
                </div>
            </div>
        `;

        body.innerHTML = html;
        modal.classList.add('active');

        document.getElementById('shareBtn')?.addEventListener('click', () => {
            this.shareResult(result);
        });

        document.getElementById('medicationBtn')?.addEventListener('click', () => {
            this.showMedicationRegimen(result);
        });

        document.getElementById('viewResultsBtn')?.addEventListener('click', () => {
            modal.classList.remove('active');
            this.showScreen('results');
        });

        document.getElementById('newTestBtn')?.addEventListener('click', () => {
            modal.classList.remove('active');
            document.querySelector('.test-selector').style.display = 'block';
            document.getElementById('testContent').style.display = 'none';
            this.state.currentTest = null;
        });
    },

    shareResult(result) {
        const shareText = `
Cognitive Assessment Report
===========================
Test: ${result.testName}
Score: ${result.score}/${result.maxScore}
Date: ${result.date}
Status: ${result.interpretation.status}

Summary: ${result.interpretation.interpretation}
${result.interpretation.details}

---
Generated from Cognitive Assessment Platform
${window.location.href}
        `.trim();

        // Copy to clipboard
        navigator.clipboard.writeText(shareText).then(() => {
            alert('Report copied to clipboard! You can share it with your doctor.');
        }).catch(() => {
            // Fallback: download as text file
            const element = document.createElement('a');
            element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(shareText));
            element.setAttribute('download', `cognitive-test-${result.id}.txt`);
            element.style.display = 'none';
            document.body.appendChild(element);
            element.click();
            document.body.removeChild(element);
        });

        // Show medication regimen option
        this.showMedicationRegimen(result);
    },

    showMedicationRegimen(result) {
        const modal = document.getElementById('resultModal');
        const body = document.getElementById('resultModalBody');

        const percentScore = (result.score / result.maxScore) * 100;
        let severity = 'Normal';

        if (result.interpretation.status.includes('Mild')) {
            severity = 'Mild Cognitive Impairment';
        } else if (result.interpretation.status.includes('Moderate') || result.interpretation.status.includes('Severe')) {
            severity = 'Moderate to Severe Cognitive Impairment';
        }

        const regimen = MedicationDatabase.generateRegimen(result.score, result.maxScore, severity);

        body.innerHTML = `
            <div style="margin-bottom: var(--spacing-lg);">
                <h2 style="color: var(--primary-color); margin-bottom: var(--spacing-lg);">Medication & Treatment Recommendations</h2>
                <p style="font-size: var(--font-size-base); color: var(--gray-dark); margin: 0;">
                    Based on your assessment results, here are evidence-based treatment options to discuss with your healthcare provider.
                </p>
            </div>

            <div id="regimen-content">
                ${formatMedicationRegimen(regimen)}
            </div>

            <div style="display: flex; gap: var(--spacing-md); margin-top: var(--spacing-xl);">
                <button class="btn-primary" onclick="App.downloadRegimen('${result.id}')">📥 Download Report</button>
                <button class="btn-secondary" onclick="document.getElementById('resultModal').classList.remove('active')">Close</button>
            </div>
        `;

        modal.classList.add('active');
    },

    downloadRegimen(resultId) {
        const result = this.state.results.find(r => r.id === resultId);
        if (!result) return;

        const percentScore = (result.score / result.maxScore) * 100;
        let severity = 'Normal';

        if (result.interpretation.status.includes('Mild')) {
            severity = 'Mild Cognitive Impairment';
        } else if (result.interpretation.status.includes('Moderate') || result.interpretation.status.includes('Severe')) {
            severity = 'Moderate to Severe Cognitive Impairment';
        }

        const regimen = MedicationDatabase.generateRegimen(result.score, result.maxScore, severity);

        let downloadText = `
COGNITIVE ASSESSMENT REPORT & TREATMENT RECOMMENDATIONS
========================================================

Date: ${new Date().toLocaleDateString()}

ASSESSMENT RESULTS
------------------
Test: ${result.testName}
Score: ${result.score}/${result.maxScore}
Assessment Date: ${result.date}
Status: ${result.interpretation.status}

Clinical Summary
${result.interpretation.interpretation}
${result.interpretation.details}

SEVERITY LEVEL
${severity}

TREATMENT RECOMMENDATIONS
--------------------------

IMPORTANT DISCLAIMER:
${MedicationDatabase.disclaimer}

RECOMMENDED MEDICATIONS:
`;

        regimen.recommendations.forEach((group) => {
            downloadText += `\n${group.category.toUpperCase()}\nPriority: ${group.priority || 'STANDARD'}\n${group.description}\n`;
            group.suggested.forEach(med => {
                downloadText += `
  • ${med.name} (${med.brand || 'Generic'})
    Dosage: ${med.dosage}
    Benefits: ${med.benefits}
    Onset: ${med.onset}
    Side Effects: ${med.sideEffects}
    Onset: ${med.onset}
`;
            });
        });

        downloadText += `\nLIFESTYLE RECOMMENDATIONS\n`;
        regimen.lifestyle.forEach(item => {
            downloadText += `  ✓ ${item}\n`;
        });

        downloadText += `\nFOLLOW-UP PLAN\n${regimen.followUp}\n`;

        downloadText += `
IMPORTANT NOTES
- Consult with your physician before starting any medication
- Individual patient factors must be considered in treatment decisions
- Regular monitoring for efficacy and side effects is essential
- Dosage adjustments may be needed based on tolerance and response

---
Generated from Cognitive Assessment Platform
${window.location.href}
        `;

        const element = document.createElement('a');
        element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(downloadText.trim()));
        element.setAttribute('download', `cognitive-assessment-${result.id}.txt`);
        element.style.display = 'none';
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    },

    // Results Management
    renderResults() {
        const resultsList = document.getElementById('resultsList');
        const noResults = document.getElementById('noResults');

        if (this.state.results.length === 0) {
            resultsList.style.display = 'none';
            noResults.style.display = 'block';
            return;
        }

        noResults.style.display = 'none';
        resultsList.style.display = 'grid';

        resultsList.innerHTML = this.state.results.map(result => {
            const statusClass = result.interpretation.status.includes('Normal') ? 'normal' :
                               result.interpretation.status.includes('Mild') ? 'mild' : 'severe';

            return `
                <div class="result-card">
                    <h3>${result.testName}</h3>
                    <p class="result-date">${result.date}</p>
                    <div class="result-score">${result.score}/${result.maxScore}</div>
                    <div class="result-status status-${statusClass}">
                        ${result.interpretation.status}
                    </div>
                    <div class="result-actions">
                        <button class="btn-secondary" onclick="App.viewResultDetail(${result.id})">View Details</button>
                        <button class="btn-secondary" onclick="App.deleteResult(${result.id})">Delete</button>
                    </div>
                </div>
            `;
        }).join('');
    },

    viewResultDetail(resultId) {
        const result = this.state.results.find(r => r.id === resultId);
        if (!result) return;

        const modal = document.getElementById('resultModal');
        const body = document.getElementById('resultModalBody');

        const statusColor = result.interpretation.status.includes('Normal') ? 'success' :
                           result.interpretation.status.includes('Mild') ? 'mild' : 'severe';

        body.innerHTML = `
            <div class="result-display">
                <h2>${result.testName}</h2>
                <div class="score-circle" style="background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));">
                    <div class="score-number">${result.score}</div>
                    <div class="score-total">of ${result.maxScore}</div>
                </div>
                <div class="result-status status-${statusColor}" style="margin: var(--spacing-lg) 0;">
                    <p style="font-weight: 600; margin-bottom: var(--spacing-sm);">${result.interpretation.status}</p>
                    <p>${result.interpretation.interpretation}</p>
                </div>
                <div class="result-details">
                    <h3>Details</h3>
                    <div class="detail-item">
                        <span class="detail-label">Date:</span>
                        <span class="detail-value">${result.date}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Score:</span>
                        <span class="detail-value">${result.score}/${result.maxScore}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Assessment:</span>
                        <span class="detail-value">${result.interpretation.details}</span>
                    </div>
                </div>
                <div style="display: flex; gap: var(--spacing-md); margin-top: var(--spacing-xl);">
                    <button class="btn-primary" onclick="App.shareResult(${JSON.stringify(result).replace(/"/g, '&quot;')})">📤 Share with Doctor</button>
                    <button class="btn-secondary" onclick="document.getElementById('resultModal').classList.remove('active')">Close</button>
                </div>
            </div>
        `;

        modal.classList.add('active');
    },

    deleteResult(resultId) {
        if (confirm('Delete this result?')) {
            this.state.results = this.state.results.filter(r => r.id !== resultId);
            this.saveData();
            this.renderResults();
        }
    },

    exportResults() {
        if (this.state.results.length === 0) {
            alert('No results to export.');
            return;
        }

        const csv = this.resultsToCSV();
        const element = document.createElement('a');
        element.setAttribute('href', 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv));
        element.setAttribute('download', `cognitive-test-results-${Date.now()}.csv`);
        element.style.display = 'none';
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    },

    resultsToCSV() {
        const headers = ['Date', 'Test Name', 'Score', 'Max Score', 'Status', 'Assessment'];
        const rows = this.state.results.map(r => [
            r.date,
            r.testName,
            r.score,
            r.maxScore,
            r.interpretation.status,
            r.interpretation.interpretation
        ]);

        return [headers, ...rows].map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');
    },

    // Provider Portal
    loginAsProvider() {
        const password = prompt('Enter provider password:');
        if (password === 'provider123') { // Simple demo password
            this.state.isProvider = true;
            localStorage.setItem('isProvider', 'true');
            document.getElementById('loginBtn').style.display = 'none';
            document.getElementById('logoutBtn').style.display = 'block';
            alert('Logged in as provider');
        } else {
            alert('Invalid password');
        }
    },

    logout() {
        this.state.isProvider = false;
        localStorage.setItem('isProvider', 'false');
        document.getElementById('loginBtn').style.display = 'block';
        document.getElementById('logoutBtn').style.display = 'none';
        this.showScreen('home');
    },

    renderProviderPortal() {
        if (!this.state.isProvider) {
            document.querySelector('.provider-container').innerHTML = `
                <div class="empty-state">
                    <h3>Provider Access Required</h3>
                    <p>Please login as a provider to access the portal.</p>
                </div>
            `;
            return;
        }

        this.renderPatients();
    },

    renderPatients() {
        const patientsList = document.getElementById('patientsList');
        if (!patientsList) return;

        if (this.state.patients.length === 0) {
            patientsList.innerHTML = '<p class="empty-state">No patients yet. Add one to get started.</p>';
            return;
        }

        patientsList.innerHTML = this.state.patients.map(patient => `
            <div class="patient-card">
                <div class="patient-name">${patient.name}</div>
                <div class="patient-info">
                    <p><strong>Age:</strong> ${patient.age}</p>
                    <p><strong>Last Test:</strong> ${patient.lastTest || 'None'}</p>
                    <p><strong>Tests Completed:</strong> ${patient.testCount || 0}</p>
                </div>
                <div class="patient-actions">
                    <button class="btn-secondary" onclick="App.viewPatientResults('${patient.id}')">View Results</button>
                    <button class="btn-secondary" onclick="App.removePatient('${patient.id}')">Remove</button>
                </div>
            </div>
        `).join('');
    },

    showAddPatientModal() {
        const modal = document.getElementById('resultModal');
        const body = document.getElementById('resultModalBody');

        body.innerHTML = `
            <h2>Add Patient</h2>
            <form id="addPatientForm" style="display: flex; flex-direction: column; gap: var(--spacing-md); margin-top: var(--spacing-lg);">
                <div>
                    <label for="patientName" style="display: block; font-weight: 600; margin-bottom: var(--spacing-sm);">Patient Name</label>
                    <input type="text" id="patientName" class="text-input" required>
                </div>
                <div>
                    <label for="patientAge" style="display: block; font-weight: 600; margin-bottom: var(--spacing-sm);">Age</label>
                    <input type="number" id="patientAge" class="text-input" min="18" required>
                </div>
                <div style="display: flex; gap: var(--spacing-md);">
                    <button type="submit" class="btn-primary" style="flex: 1;">Add Patient</button>
                    <button type="button" class="btn-secondary" style="flex: 1;" onclick="document.getElementById('resultModal').classList.remove('active')">Cancel</button>
                </div>
            </form>
        `;

        modal.classList.add('active');

        document.getElementById('addPatientForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('patientName').value;
            const age = document.getElementById('patientAge').value;

            this.state.patients.push({
                id: Date.now().toString(),
                name,
                age,
                testCount: 0,
                lastTest: null
            });

            this.saveData();
            modal.classList.remove('active');
            this.renderPatients();
        });
    },

    viewPatientResults(patientId) {
        alert('Patient results view - coming soon!');
    },

    removePatient(patientId) {
        if (confirm('Remove this patient?')) {
            this.state.patients = this.state.patients.filter(p => p.id !== patientId);
            this.saveData();
            this.renderPatients();
        }
    },

    switchTab(tabName) {
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tabName);
        });

        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });

        document.getElementById(`${tabName}-tab`)?.classList.add('active');
    },

    // Theme Management
    toggleDarkMode() {
        this.state.darkMode = !this.state.darkMode;
        localStorage.setItem('darkMode', this.state.darkMode);
        this.applyDarkMode();
    },

    applyDarkMode() {
        document.body.classList.toggle('dark-mode', this.state.darkMode);
        const btn = document.getElementById('toggleTheme');
        if (btn) {
            btn.textContent = this.state.darkMode ? '☀️ Light Mode' : '🌙 Dark Mode';
        }
    },

    // Data Management
    saveData() {
        localStorage.setItem('cognitiveTestsData', JSON.stringify({
            results: this.state.results,
            patients: this.state.patients
        }));
    },

    loadData() {
        const data = localStorage.getItem('cognitiveTestsData');
        if (data) {
            const parsed = JSON.parse(data);
            this.state.results = parsed.results || [];
            this.state.patients = parsed.patients || [];
        }

        this.state.isProvider = localStorage.getItem('isProvider') === 'true';
        if (this.state.isProvider) {
            document.getElementById('loginBtn').style.display = 'none';
            document.getElementById('logoutBtn').style.display = 'block';
        }
    }
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
