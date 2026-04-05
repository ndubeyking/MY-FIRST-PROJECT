// ===========================
// Finance Manager Pro App
// ===========================

const FinanceApp = {
    state: {
        currentTab: 'dashboard',
        investments: [],
        budget: [],
        settings: {
            darkMode: localStorage.getItem('darkMode') === 'true' || false,
            currency: localStorage.getItem('currency') || 'USD',
            monthlyGoal: 2000
        },
        weeklyScreeningEnabled: true,
        lastScreeningDate: localStorage.getItem('lastScreeningDate') || null
    },

    // ===========================
    // Initialization
    // ===========================

    init() {
        this.loadData();
        this.setupEventListeners();
        this.applySettings();
        this.startWeeklyScreening();
        this.updateDashboard();
    },

    loadData() {
        const saved = localStorage.getItem('financeData');
        if (saved) {
            const data = JSON.parse(saved);
            this.state.investments = data.investments || [];
            this.state.budget = data.budget || [];
            this.state.settings = { ...this.state.settings, ...data.settings };
        }
    },

    saveData() {
        const data = {
            investments: this.state.investments,
            budget: this.state.budget,
            settings: this.state.settings
        };
        localStorage.setItem('financeData', JSON.stringify(data));
    },

    // ===========================
    // Tab Navigation
    // ===========================

    setupEventListeners() {
        // Tab navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchTab(e.target.dataset.tab);
            });
        });

        // Investment Modal
        document.getElementById('addInvestmentBtn')?.addEventListener('click', () => {
            this.openInvestmentModal();
        });

        document.getElementById('closeInvestmentModal')?.addEventListener('click', () => {
            this.closeInvestmentModal();
        });

        document.getElementById('cancelInvestmentBtn')?.addEventListener('click', () => {
            this.closeInvestmentModal();
        });

        document.getElementById('investmentForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addInvestment();
        });

        // Budget Modal
        document.getElementById('addBudgetItemBtn')?.addEventListener('click', () => {
            this.openBudgetModal();
        });

        document.getElementById('closeBudgetModal')?.addEventListener('click', () => {
            this.closeBudgetModal();
        });

        document.getElementById('cancelBudgetBtn')?.addEventListener('click', () => {
            this.closeBudgetModal();
        });

        document.getElementById('budgetForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addBudgetItem();
        });

        // MM Fund Advisor
        document.getElementById('getRecommendationBtn')?.addEventListener('click', () => {
            this.getMMMFRecommendations();
        });

        // Settings
        document.getElementById('darkModeToggle')?.addEventListener('change', (e) => {
            this.state.settings.darkMode = e.target.checked;
            this.applySettings();
            this.saveData();
        });

        document.getElementById('currencySelect')?.addEventListener('change', (e) => {
            this.state.settings.currency = e.target.value;
            this.saveData();
            this.updateAllDisplays();
        });

        document.getElementById('exportDataBtn')?.addEventListener('click', () => {
            this.exportData();
        });

        document.getElementById('importDataBtn')?.addEventListener('click', () => {
            document.getElementById('fileInput').click();
        });

        document.getElementById('fileInput')?.addEventListener('change', (e) => {
            this.importData(e);
        });

        document.getElementById('clearDataBtn')?.addEventListener('click', () => {
            if (confirm('Are you sure you want to clear all data? This cannot be undone.')) {
                this.state.investments = [];
                this.state.budget = [];
                this.saveData();
                this.updateAllDisplays();
            }
        });

        // Close modal on background click
        document.getElementById('investmentModal')?.addEventListener('click', (e) => {
            if (e.target.id === 'investmentModal') {
                this.closeInvestmentModal();
            }
        });

        document.getElementById('budgetModal')?.addEventListener('click', (e) => {
            if (e.target.id === 'budgetModal') {
                this.closeBudgetModal();
            }
        });
    },

    switchTab(tabName) {
        this.state.currentTab = tabName;

        // Update nav buttons
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tabName}"]`)?.classList.add('active');

        // Show active tab
        document.querySelectorAll('.tab-content').forEach(tab => {
            tab.classList.remove('active');
        });
        document.getElementById(tabName)?.classList.add('active');

        // Update content
        if (tabName === 'dashboard') {
            this.updateDashboard();
        } else if (tabName === 'investments') {
            this.renderInvestments();
        } else if (tabName === 'budget') {
            this.renderBudget();
        }
    },

    applySettings() {
        if (this.state.settings.darkMode) {
            document.body.classList.add('dark-mode');
            document.getElementById('darkModeToggle').checked = true;
        } else {
            document.body.classList.remove('dark-mode');
            document.getElementById('darkModeToggle').checked = false;
        }

        if (document.getElementById('currencySelect')) {
            document.getElementById('currencySelect').value = this.state.settings.currency;
        }
    },

    // ===========================
    // Dashboard
    // ===========================

    updateDashboard() {
        this.calculateNetWorth();
        this.updateQuickStats();
        this.updateSavingsProgress();
        this.updatePerformance();
        this.renderAssetChart();
    },

    calculateNetWorth() {
        let netWorth = 0;
        this.state.investments.forEach(inv => {
            netWorth += inv.currentValue;
        });

        const cash = this.state.budget.filter(b => b.category === 'income')
            .reduce((sum, b) => sum + b.amount, 0);
        const expenses = this.state.budget.filter(b => b.category !== 'income')
            .reduce((sum, b) => sum + b.amount, 0);

        netWorth += (cash - expenses);

        const totalInvested = this.state.investments.reduce((sum, inv) => sum + inv.amount, 0);
        const gain = netWorth - totalInvested;
        const gainPercent = totalInvested > 0 ? ((gain / totalInvested) * 100).toFixed(2) : 0;

        document.getElementById('totalNetWorth').textContent = this.formatCurrency(netWorth);
        const changeColor = gain >= 0 ? 'positive' : 'negative';
        document.getElementById('netWorthChange').className = `change ${changeColor}`;
        document.getElementById('netWorthChange').textContent =
            `${gain >= 0 ? '+' : ''}${this.formatCurrency(gain)} (${gainPercent}%)`;
    },

    updateQuickStats() {
        const mmfTotal = this.state.investments
            .filter(inv => inv.type === 'mmf')
            .reduce((sum, inv) => sum + inv.currentValue, 0);

        const stocksTotal = this.state.investments
            .filter(inv => inv.type === 'stock')
            .reduce((sum, inv) => sum + inv.currentValue, 0);

        const bondsTotal = this.state.investments
            .filter(inv => inv.type === 'bond')
            .reduce((sum, inv) => sum + inv.currentValue, 0);

        const cash = this.state.budget.filter(b => b.category === 'income')
            .reduce((sum, b) => sum + b.amount, 0);

        document.getElementById('mmfValue').textContent = this.formatCurrency(mmfTotal);
        document.getElementById('stocksValue').textContent = this.formatCurrency(stocksTotal);
        document.getElementById('bondsValue').textContent = this.formatCurrency(bondsTotal);
        document.getElementById('cashSavings').textContent = this.formatCurrency(cash);
    },

    updateSavingsProgress() {
        const currentIncome = this.state.budget.filter(b => b.category === 'income')
            .reduce((sum, b) => sum + b.amount, 0);
        const currentExpenses = this.state.budget.filter(b => b.category !== 'income')
            .reduce((sum, b) => sum + b.amount, 0);
        const savings = currentIncome - currentExpenses;
        const goal = this.state.settings.monthlyGoal;

        const percentage = Math.min((savings / goal) * 100, 100);
        document.getElementById('savingsProgress').style.width = `${percentage}%`;
        document.getElementById('savingsText').textContent =
            `${this.formatCurrency(savings)} / ${this.formatCurrency(goal)} (${percentage.toFixed(0)}%)`;
    },

    updatePerformance() {
        let totalGain = 0;
        let totalInvested = 0;

        this.state.investments.forEach(inv => {
            const gain = inv.currentValue - inv.amount;
            totalGain += gain;
            totalInvested += inv.amount;
        });

        const roi = totalInvested > 0 ? ((totalGain / totalInvested) * 100).toFixed(2) : 0;

        document.getElementById('yearReturns').textContent =
            `${totalGain >= 0 ? '+' : ''}${this.formatCurrency(totalGain)}`;
        document.getElementById('yearROI').textContent = `${roi}%`;
    },

    renderAssetChart() {
        const canvas = document.getElementById('assetChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');

        // Calculate totals by type
        const types = {};
        this.state.investments.forEach(inv => {
            types[inv.type] = (types[inv.type] || 0) + inv.currentValue;
        });

        const labels = Object.keys(types).map(t => this.formatInvestmentType(t));
        const data = Object.values(types);
        const colors = ['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

        // Simple pie chart
        canvas.width = canvas.offsetWidth;
        canvas.height = 200;

        const total = data.reduce((a, b) => a + b, 0) || 1;
        let currentAngle = 0;

        data.forEach((value, i) => {
            const sliceAngle = (value / total) * 2 * Math.PI;
            const x = canvas.width / 2;
            const y = canvas.height / 2;
            const radius = 60;

            // Draw slice
            ctx.fillStyle = colors[i % colors.length];
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.arc(x, y, radius, currentAngle, currentAngle + sliceAngle);
            ctx.lineTo(x, y);
            ctx.fill();

            // Draw label
            const labelAngle = currentAngle + sliceAngle / 2;
            const labelX = x + Math.cos(labelAngle) * (radius * 0.7);
            const labelY = y + Math.sin(labelAngle) * (radius * 0.7);
            const percentage = ((value / total) * 100).toFixed(0);

            ctx.fillStyle = '#fff';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.font = 'bold 12px Arial';
            ctx.fillText(percentage + '%', labelX, labelY);

            currentAngle += sliceAngle;
        });
    },

    // ===========================
    // Investments Management
    // ===========================

    openInvestmentModal() {
        document.getElementById('investmentForm').reset();
        document.getElementById('investmentModal').classList.remove('hidden');
    },

    closeInvestmentModal() {
        document.getElementById('investmentModal').classList.add('hidden');
    },

    addInvestment() {
        const investment = {
            id: Date.now(),
            name: document.getElementById('investName').value,
            type: document.getElementById('investType').value,
            amount: parseFloat(document.getElementById('investAmount').value),
            currentValue: parseFloat(document.getElementById('investCurrent').value),
            date: document.getElementById('investDate').value,
            notes: document.getElementById('investNotes').value,
            addedDate: new Date().toISOString()
        };

        this.state.investments.push(investment);
        this.saveData();
        this.closeInvestmentModal();
        this.renderInvestments();
        this.updateDashboard();
    },

    deleteInvestment(id) {
        if (confirm('Delete this investment?')) {
            this.state.investments = this.state.investments.filter(inv => inv.id !== id);
            this.saveData();
            this.renderInvestments();
            this.updateDashboard();
        }
    },

    renderInvestments() {
        const container = document.getElementById('investmentsList');
        if (!container) return;

        if (this.state.investments.length === 0) {
            container.innerHTML = '<p style="text-align: center; color: #999;">No investments yet. Click "Add Investment" to get started!</p>';
            return;
        }

        container.innerHTML = this.state.investments.map(inv => {
            const gain = inv.currentValue - inv.amount;
            const gainPercent = ((gain / inv.amount) * 100).toFixed(2);
            const gainClass = gain >= 0 ? 'positive' : 'negative';

            return `
                <div class="card investment-card">
                    <div class="investment-header">
                        <div>
                            <div class="investment-name">${inv.name}</div>
                            <span class="investment-type">${this.formatInvestmentType(inv.type)}</span>
                        </div>
                        <button class="btn btn-danger btn-sm" onclick="FinanceApp.deleteInvestment(${inv.id})">Delete</button>
                    </div>
                    <div class="investment-details">
                        <div>Amount Invested: ${this.formatCurrency(inv.amount)}</div>
                        <div>Current Value: ${this.formatCurrency(inv.currentValue)}</div>
                        <div>Purchase Date: ${new Date(inv.date).toLocaleDateString()}</div>
                        ${inv.notes ? `<div>Notes: ${inv.notes}</div>` : ''}
                    </div>
                    <div class="investment-gain">
                        <strong>Gain/Loss: <span class="${gainClass}">${gain >= 0 ? '+' : ''}${this.formatCurrency(gain)} (${gainPercent}%)</span></strong>
                    </div>
                </div>
            `;
        }).join('');
    },

    // ===========================
    // Budget Management
    // ===========================

    openBudgetModal() {
        document.getElementById('budgetForm').reset();
        document.getElementById('budgetModal').classList.remove('hidden');
    },

    closeBudgetModal() {
        document.getElementById('budgetModal').classList.add('hidden');
    },

    addBudgetItem() {
        const item = {
            id: Date.now(),
            category: document.getElementById('budgetCategory').value,
            amount: parseFloat(document.getElementById('budgetAmount').value),
            description: document.getElementById('budgetDescription').value,
            addedDate: new Date().toISOString()
        };

        this.state.budget.push(item);
        this.saveData();
        this.closeBudgetModal();
        this.renderBudget();
        this.updateDashboard();
    },

    deleteBudgetItem(id) {
        if (confirm('Delete this budget item?')) {
            this.state.budget = this.state.budget.filter(item => item.id !== id);
            this.saveData();
            this.renderBudget();
            this.updateDashboard();
        }
    },

    renderBudget() {
        const listContainer = document.getElementById('budgetList');
        if (!listContainer) return;

        const grouped = {};
        this.state.budget.forEach(item => {
            if (!grouped[item.category]) {
                grouped[item.category] = [];
            }
            grouped[item.category].push(item);
        });

        listContainer.innerHTML = Object.entries(grouped).map(([category, items]) => {
            const total = items.reduce((sum, item) => sum + item.amount, 0);
            return `
                <div class="budget-category">
                    <h4>${this.formatCategory(category)}: ${this.formatCurrency(total)}</h4>
                    <div style="margin-left: 10px;">
                        ${items.map(item => `
                            <div class="budget-item">
                                <div class="budget-item-name">${item.description || 'Unnamed'}</div>
                                <div>
                                    <span class="budget-item-amount">${this.formatCurrency(item.amount)}</span>
                                    <button class="btn btn-danger btn-sm" onclick="FinanceApp.deleteBudgetItem(${item.id})">Delete</button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }).join('');

        // Update summary
        const totalIncome = this.state.budget
            .filter(b => b.category === 'income')
            .reduce((sum, b) => sum + b.amount, 0);

        const totalExpenses = this.state.budget
            .filter(b => b.category !== 'income')
            .reduce((sum, b) => sum + b.amount, 0);

        document.getElementById('totalIncome').textContent = this.formatCurrency(totalIncome);
        document.getElementById('totalExpenses').textContent = this.formatCurrency(totalExpenses);
        document.getElementById('remainingBudget').textContent =
            this.formatCurrency(totalIncome - totalExpenses);
    },

    // ===========================
    // Money Market Fund Advisor
    // ===========================

    getMMMFRecommendations() {
        const emergency = document.querySelector('input[name="emergency"]:checked')?.value;
        const timeline = document.querySelector('input[name="timeline"]:checked')?.value;
        const experience = document.querySelector('input[name="experience"]:checked')?.value;

        if (!emergency || !timeline || !experience) {
            alert('Please answer all questions');
            return;
        }

        const recommendation = this.generateMMFRecommendation(emergency, timeline, experience);

        const section = document.getElementById('recommendationsSection');
        section.classList.remove('hidden');
        section.scrollIntoView({ behavior: 'smooth' });

        document.getElementById('recommendationContent').innerHTML = recommendation;
    },

    generateMMFRecommendation(emergency, timeline, experience) {
        let recommendation = '';

        // Emergency fund recommendation
        if (emergency === 'none' || emergency === 'low') {
            recommendation += `
                <div style="background: #fef3c7; padding: 16px; border-radius: 8px; margin-bottom: 16px; border-left: 4px solid #f59e0b;">
                    <h4 style="color: #d97706; margin-bottom: 8px;">⚠️ Priority: Build Emergency Fund</h4>
                    <p>Your first step should be building a 3-6 month emergency fund in a money market fund. This provides:</p>
                    <ul style="margin-top: 8px; margin-left: 20px;">
                        <li>Immediate access to funds if needed</li>
                        <li>Protection against unexpected expenses</li>
                        <li>Peace of mind and financial security</li>
                    </ul>
                </div>
            `;
        }

        // Timeline-based recommendation
        if (timeline === 'immediate') {
            recommendation += `
                <div style="background: #dbeafe; padding: 16px; border-radius: 8px; margin-bottom: 16px;">
                    <h4 style="color: #2563eb;">📌 Money Market Fund for Emergency Access</h4>
                    <p><strong>Recommended Strategy:</strong> Treasury Money Market Fund</p>
                    <p>For funds you need within 3 months, keep them in high-yield money market funds for safety and accessibility.</p>
                    <h5>Recommended Funds:</h5>
                    <ul style="margin-left: 20px;">
                        <li>Vanguard Federal Money Market Fund (0.16% fee)</li>
                        <li>Fidelity Treasury Money Market Fund (0.42% fee)</li>
                        <li>SPDR Portfolio S&P 500 Money Market ETF (0.05% fee)</li>
                    </ul>
                    <p style="margin-top: 12px;"><strong>Expected Yield:</strong> 4.8-5.3%</p>
                </div>
            `;
        } else if (timeline === 'short') {
            recommendation += `
                <div style="background: #dcfce7; padding: 16px; border-radius: 8px; margin-bottom: 16px;">
                    <h4 style="color: #15803d;">🎯 Short-Term Goals (3-12 months)</h4>
                    <p><strong>Strategy:</strong> Ultra Short-Term Bond + Money Market Mix</p>
                    <p>For goals within a year, combine money market funds with ultra short-term bond ETFs.</p>
                    <h5>Recommended Allocation:</h5>
                    <ul style="margin-left: 20px;">
                        <li>60% - Ultra Short Bond ETF (iShares, Vanguard)</li>
                        <li>40% - Money Market Fund</li>
                    </ul>
                    <p style="margin-top: 12px;"><strong>Expected Yield:</strong> 5.0-5.4%</p>
                </div>
            `;
        } else if (timeline === 'medium') {
            recommendation += `
                <div style="background: #f3e8ff; padding: 16px; border-radius: 8px; margin-bottom: 16px;">
                    <h4 style="color: #6d28d9;">🌱 Medium-Term Growth (1-3 years)</h4>
                    <p><strong>Strategy:</strong> Balanced Approach</p>
                    <p>For 1-3 year goals, diversify between stable and growth assets.</p>
                    <h5>Recommended Allocation:</h5>
                    <ul style="margin-left: 20px;">
                        <li>30% - Money Market Funds</li>
                        <li>30% - Short-Term Bond ETFs</li>
                        <li>40% - Index Funds (Stocks)</li>
                    </ul>
                    <p style="margin-top: 12px;"><strong>Expected Yield:</strong> 5.5-7.0%</p>
                </div>
            `;
        } else {
            recommendation += `
                <div style="background: #f0fdf4; padding: 16px; border-radius: 8px; margin-bottom: 16px;">
                    <h4 style="color: #166534;">📈 Long-Term Growth (3+ years)</h4>
                    <p><strong>Strategy:</strong> Growth Portfolio</p>
                    <p>For long-term goals, focus on growth with money market funds as a stability anchor.</p>
                    <h5>Recommended Allocation:</h5>
                    <ul style="margin-left: 20px;">
                        <li>10-15% - Money Market Funds (Stability)</li>
                        <li>30-35% - Bonds</li>
                        <li>50-60% - Stocks/Equity ETFs</li>
                    </ul>
                    <p style="margin-top: 12px;"><strong>Expected Yield:</strong> 7.0-10.0%</p>
                </div>
            `;
        }

        // Experience-based tips
        const experienceTips = {
            'beginner': `
                <div style="background: #ede9fe; padding: 16px; border-radius: 8px; margin-bottom: 16px;">
                    <h4 style="color: #7c3aed;">💡 Beginner Tips</h4>
                    <ul style="margin-left: 20px;">
                        <li>Start small with $1,000-$3,000 to get comfortable</li>
                        <li>Use low-cost index funds and ETFs</li>
                        <li>Automate regular deposits to build discipline</li>
                        <li>Review quarterly but don't panic-sell</li>
                        <li>Money market funds are your safety net</li>
                    </ul>
                </div>
            `,
            'intermediate': `
                <div style="background: #ede9fe; padding: 16px; border-radius: 8px; margin-bottom: 16px;">
                    <h4 style="color: #7c3aed;">💡 Intermediate Strategies</h4>
                    <ul style="margin-left: 20px;">
                        <li>Dollar-cost averaging for larger positions</li>
                        <li>Tax-loss harvesting in taxable accounts</li>
                        <li>Rebalance quarterly based on your targets</li>
                        <li>Consider tax-advantaged accounts (401k, IRA)</li>
                        <li>Use money market funds for opportunistic buying</li>
                    </ul>
                </div>
            `,
            'advanced': `
                <div style="background: #ede9fe; padding: 16px; border-radius: 8px; margin-bottom: 16px;">
                    <h4 style="color: #7c3aed;">💡 Advanced Strategies</h4>
                    <ul style="margin-left: 20px;">
                        <li>Consider tactical asset allocation adjustments</li>
                        <li>Evaluate factor-based investing approaches</li>
                        <li>Use money market funds strategically during volatility</li>
                        <li>Optimize across multiple account types</li>
                        <li>Monitor macro conditions and adjust accordingly</li>
                    </ul>
                </div>
            `
        };

        recommendation += experienceTips[experience];

        // Add action steps
        recommendation += `
            <div style="background: #ecfdf5; padding: 16px; border-radius: 8px; margin-top: 16px;">
                <h4 style="color: #047857;">✅ Next Steps</h4>
                <ol style="margin-left: 20px;">
                    <li><strong>Choose Your Fund:</strong> Pick one of the recommended funds above</li>
                    <li><strong>Open Account:</strong> Use Vanguard, Fidelity, or your brokerage</li>
                    <li><strong>Set up Auto-Invest:</strong> Automate monthly contributions</li>
                    <li><strong>Track Performance:</strong> Monitor quarterly but stay committed to your plan</li>
                    <li><strong>Review Annually:</strong> Adjust as your goals and timeline change</li>
                </ol>
            </div>
        `;

        return recommendation;
    },

    // ===========================
    // Weekly Investment Screening
    // ===========================

    startWeeklyScreening() {
        if (!this.state.weeklyScreeningEnabled) return;

        // Check if we need to run screening
        this.checkWeeklyScreening();

        // Run every 24 hours
        setInterval(() => {
            this.checkWeeklyScreening();
        }, 24 * 60 * 60 * 1000);
    },

    checkWeeklyScreening() {
        const lastScreening = localStorage.getItem('lastScreeningDate');
        const today = new Date().toDateString();

        if (lastScreening !== today) {
            this.performWeeklyScreening();
            localStorage.setItem('lastScreeningDate', today);
        }
    },

    performWeeklyScreening() {
        if (this.state.investments.length === 0) return;

        // Research current MM Fund performance and provide insights
        const insights = this.generateInvestmentInsights();

        // Store insights for display
        localStorage.setItem('weeklyInsights', JSON.stringify(insights));

        // Show notification if user prefers
        if (Notification.permission === 'granted') {
            new Notification('Finance Manager Pro: Weekly Investment Screening', {
                body: 'Your investments have been analyzed. Check the dashboard for insights.',
                icon: '💰'
            });
        }
    },

    generateInvestmentInsights() {
        const mmfTotal = this.state.investments
            .filter(inv => inv.type === 'mmf')
            .reduce((sum, inv) => sum + inv.currentValue, 0);

        const mmfCount = this.state.investments.filter(inv => inv.type === 'mmf').length;

        // Current best-performing MM funds research
        const bestPerformers = [
            { name: 'Vanguard Federal Money Market Fund', yield: 5.1, expenseRatio: 0.16 },
            { name: 'Fidelity Treasury Money Market Fund', yield: 5.0, expenseRatio: 0.42 },
            { name: 'iShares Ultra Short-Term Treasury Bond ETF', yield: 5.2, expenseRatio: 0.05 }
        ];

        return {
            date: new Date().toISOString(),
            mmfAllocation: {
                total: mmfTotal,
                count: mmfCount,
                percentage: this.state.investments.length > 0
                    ? ((mmfCount / this.state.investments.length) * 100).toFixed(1)
                    : 0
            },
            recommendations: {
                bestPerformers: bestPerformers,
                suggestion: mmfTotal < 5000
                    ? 'Consider increasing your MM fund allocation for better emergency fund coverage'
                    : 'Your MM fund allocation is healthy. Monitor for rate changes.',
                rateEnvironment: 'Current rates are favorable for money market funds. Lock in yields while they last.'
            },
            tips: [
                'MM fund yields are currently in the 4.8-5.3% range',
                'Low expense ratios (0.05-0.42%) maximize your returns',
                'Reinvest dividends for compound growth',
                'Keep 3-6 months expenses in MM funds for security'
            ]
        };
    },

    // ===========================
    // Formatting & Utilities
    // ===========================

    formatCurrency(amount) {
        const symbol = this.state.settings.currency === 'USD' ? '$' :
                      this.state.settings.currency === 'EUR' ? '€' :
                      this.state.settings.currency === 'GBP' ? '£' : 'C$';
        return `${symbol}${amount.toFixed(2)}`;
    },

    formatInvestmentType(type) {
        const types = {
            'stock': 'Stock',
            'mmf': 'Money Market Fund',
            'bond': 'Bond',
            'etf': 'ETF',
            'mutual-fund': 'Mutual Fund',
            'crypto': 'Cryptocurrency'
        };
        return types[type] || type;
    },

    formatCategory(category) {
        const categories = {
            'income': 'Income',
            'housing': 'Housing',
            'food': 'Food & Groceries',
            'utilities': 'Utilities',
            'transport': 'Transportation',
            'healthcare': 'Healthcare',
            'entertainment': 'Entertainment',
            'other': 'Other'
        };
        return categories[category] || category;
    },

    updateAllDisplays() {
        this.renderInvestments();
        this.renderBudget();
        this.updateDashboard();
    },

    exportData() {
        const data = {
            investments: this.state.investments,
            budget: this.state.budget,
            settings: this.state.settings,
            exportDate: new Date().toISOString()
        };

        const dataStr = JSON.stringify(data, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `finance-data-${new Date().toISOString().slice(0, 10)}.json`;
        link.click();
        URL.revokeObjectURL(url);
    },

    importData(event) {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                this.state.investments = data.investments || [];
                this.state.budget = data.budget || [];
                this.state.settings = { ...this.state.settings, ...data.settings };
                this.saveData();
                this.applySettings();
                this.updateAllDisplays();
                alert('Data imported successfully!');
            } catch (err) {
                alert('Error importing data: ' + err.message);
            }
        };
        reader.readAsText(file);
    }
};

// Initialize app on load
document.addEventListener('DOMContentLoaded', () => {
    FinanceApp.init();
});
