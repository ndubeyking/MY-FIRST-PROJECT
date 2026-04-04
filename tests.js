// ===========================
// Cognitive Tests Implementation
// ===========================

const Tests = {
    // MMSE (Mini-Mental State Exam) - 30 points total
    MMSE: {
        name: 'Mini-Mental State Examination',
        shortName: 'MMSE',
        maxScore: 30,
        timeEstimate: '10 minutes',
        questions: [
            {
                id: 'mmse-orientation-year',
                question: 'What is the current year?',
                questionText: 'What is today\'s year?',
                type: 'text',
                points: 1,
                acceptedAnswers: ['2024', '2025', '2026'],
                instruction: 'Please tell us the current year'
            },
            {
                id: 'mmse-orientation-season',
                question: 'What season is it?',
                questionText: 'What season are we in?',
                type: 'select',
                points: 1,
                options: ['Spring', 'Summer', 'Fall', 'Winter'],
                correctAnswer: function() {
                    const month = new Date().getMonth();
                    if (month >= 2 && month <= 4) return 'Spring';
                    if (month >= 5 && month <= 7) return 'Summer';
                    if (month >= 8 && month <= 10) return 'Fall';
                    return 'Winter';
                },
                instruction: 'Choose the correct season'
            },
            {
                id: 'mmse-orientation-date',
                question: 'What is today\'s date?',
                questionText: 'Can you tell us the date? (Month, Day, Year)',
                type: 'text',
                points: 1,
                acceptedAnswers: [], // Accept any reasonable date format
                instruction: 'Please provide today\'s date'
            },
            {
                id: 'mmse-orientation-day',
                question: 'What day of the week is it?',
                questionText: 'What day of the week is it?',
                type: 'select',
                points: 1,
                options: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
                correctAnswer: function() {
                    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
                    return days[new Date().getDay()];
                },
                instruction: 'Choose today\'s day of the week'
            },
            {
                id: 'mmse-registration',
                question: 'Can you remember these three words?',
                questionText: 'I will say three words. Listen carefully and remember them, because I will ask you to recall them later. The words are: Apple, Table, Penny.',
                type: 'info',
                points: 0,
                instruction: 'Please listen and remember these words: Apple, Table, Penny'
            },
            {
                id: 'mmse-attention',
                question: 'Serial 7s: Start from 100 and subtract 7 repeatedly',
                questionText: 'Starting from 100, subtract 7 and continue subtracting 7. What do you get?',
                type: 'serial',
                points: 5,
                instruction: 'Count backwards from 100, subtracting 7 each time',
                expectedSequence: [93, 86, 79, 72, 65]
            },
            {
                id: 'mmse-recall',
                question: 'Recall the three words from earlier',
                questionText: 'Can you recall the three words I mentioned earlier?',
                type: 'recall',
                points: 3,
                words: ['Apple', 'Table', 'Penny'],
                instruction: 'Try to remember the three words from the beginning'
            },
            {
                id: 'mmse-naming',
                question: 'Name these objects',
                questionText: 'I will show you objects and ask you to name them.',
                type: 'multiselect',
                points: 2,
                instruction: 'Can you name a watch and a pen?'
            },
            {
                id: 'mmse-repeat',
                question: 'Repeat this phrase',
                questionText: 'Please repeat this phrase: "No ifs, ands, or buts"',
                type: 'text',
                points: 1,
                acceptedAnswers: ['No ifs, ands, or buts', 'no ifs ands or buts'],
                instruction: 'Listen carefully and repeat exactly'
            },
            {
                id: 'mmse-command',
                question: 'Follow a three-stage command',
                questionText: 'I will give you a piece of paper. Take the paper in your right hand, fold it in half, and put it on the floor.',
                type: 'checkbox',
                points: 3,
                instruction: 'Follow these three steps in order',
                steps: ['Take paper in right hand', 'Fold it in half', 'Put it on the floor']
            },
            {
                id: 'mmse-reading',
                question: 'Read and obey',
                questionText: 'Please read and do what it says: "Close your eyes"',
                type: 'text',
                points: 1,
                instruction: 'Read the instruction carefully'
            },
            {
                id: 'mmse-writing',
                question: 'Write a sentence',
                questionText: 'Can you write a complete sentence of your choosing?',
                type: 'textarea',
                points: 1,
                instruction: 'Write any complete sentence'
            },
            {
                id: 'mmse-drawing',
                question: 'Copy a design',
                questionText: 'Please try to copy this design (two intersecting pentagons)',
                type: 'drawing',
                points: 1,
                instruction: 'Copy the two intersecting pentagons'
            }
        ],
        interpretation: function(score) {
            if (score >= 24) {
                return {
                    status: 'Normal',
                    interpretation: 'Your cognitive assessment is within normal range.',
                    details: 'No significant cognitive impairment detected.'
                };
            } else if (score >= 18) {
                return {
                    status: 'Mild Cognitive Impairment',
                    interpretation: 'There may be some areas of cognitive concern.',
                    details: 'Further evaluation by a healthcare provider is recommended.'
                };
            } else {
                return {
                    status: 'Moderate to Severe Cognitive Impairment',
                    interpretation: 'Significant cognitive concerns have been identified.',
                    details: 'Please consult with a healthcare provider for further assessment.'
                };
            }
        }
    },

    // Mini-Cog Test - 3 points total
    MINICOG: {
        name: 'Mini-Cog Test',
        shortName: 'Mini-Cog',
        maxScore: 3,
        timeEstimate: '3 minutes',
        questions: [
            {
                id: 'minicog-recall-intro',
                question: 'Remember these words',
                questionText: 'Please listen and remember these three words: Banana, Sunrise, Chair',
                type: 'info',
                points: 0,
                instruction: 'Remember: Banana, Sunrise, Chair'
            },
            {
                id: 'minicog-clock',
                question: 'Draw a clock showing 10:10',
                questionText: 'Please draw a clock and set the time to 10:10',
                type: 'clock-drawing',
                points: 1,
                instruction: 'Draw a clock and set it to show 10:10'
            },
            {
                id: 'minicog-recall',
                question: 'Recall the three words',
                questionText: 'Can you remember the three words I mentioned at the beginning?',
                type: 'recall',
                points: 2,
                words: ['Banana', 'Sunrise', 'Chair'],
                instruction: 'Try to remember the three words from the start'
            }
        ],
        interpretation: function(score) {
            if (score >= 2) {
                return {
                    status: 'Normal',
                    interpretation: 'Your cognitive screening is normal.',
                    details: 'No signs of cognitive impairment detected.'
                };
            } else {
                return {
                    status: 'Possible Cognitive Impairment',
                    interpretation: 'Your screening suggests possible cognitive concerns.',
                    details: 'Further evaluation with a full cognitive test is recommended.'
                };
            }
        }
    },

    // SLUMS (Saint Louis University Mental Status) - 11 points total
    SLUMS: {
        name: 'Saint Louis University Mental Status Exam',
        shortName: 'SLUMS',
        maxScore: 11,
        timeEstimate: '5 minutes',
        questions: [
            {
                id: 'slums-alert',
                question: 'Are you alert?',
                questionText: 'Are you alert and awake?',
                type: 'select',
                points: 0,
                options: ['Yes', 'Drowsy', 'Confused'],
                instruction: 'Rate your alertness'
            },
            {
                id: 'slums-orientation-person',
                question: 'Who are you?',
                questionText: 'What is your name?',
                type: 'text',
                points: 1,
                instruction: 'Please tell us your name'
            },
            {
                id: 'slums-orientation-location',
                question: 'Where are you?',
                questionText: 'What is the name of this place?',
                type: 'text',
                points: 1,
                instruction: 'Tell us where you are right now'
            },
            {
                id: 'slums-orientation-time',
                question: 'What is the current date?',
                questionText: 'What is today\'s date?',
                type: 'text',
                points: 1,
                instruction: 'Please provide today\'s date'
            },
            {
                id: 'slums-attention-repeat',
                question: 'Repeat this word',
                questionText: 'Please repeat this word: Honey',
                type: 'text',
                points: 1,
                acceptedAnswers: ['Honey', 'honey'],
                instruction: 'Listen and repeat the word'
            },
            {
                id: 'slums-immediate-recall',
                question: 'Listen and remember',
                questionText: 'I will say three words. Remember them: Face, Velvet, Garden',
                type: 'info',
                points: 0,
                instruction: 'Remember: Face, Velvet, Garden'
            },
            {
                id: 'slums-attention-months',
                question: 'Say the months backwards',
                questionText: 'Can you say the months of the year in reverse order starting from December?',
                type: 'textarea',
                points: 2,
                instruction: 'List the months backwards (December, November, etc.)'
            },
            {
                id: 'slums-delayed-recall',
                question: 'Recall the three words',
                questionText: 'Can you recall the three words from earlier?',
                type: 'recall',
                points: 3,
                words: ['Face', 'Velvet', 'Garden'],
                instruction: 'Try to remember the three words'
            },
            {
                id: 'slums-knowledge',
                question: 'General knowledge',
                questionText: 'Who is the current President?',
                type: 'text',
                points: 1,
                instruction: 'Name the current or recent president'
            },
            {
                id: 'slums-attention-serial',
                question: 'Count backwards from 20 by 3s',
                questionText: 'Starting from 20, count backwards by 3s. What do you get?',
                type: 'serial',
                points: 2,
                expectedSequence: [17, 14, 11, 8, 5, 2],
                instruction: 'Count: 20, 17, 14, 11, 8, 5, 2'
            }
        ],
        interpretation: function(score) {
            if (score >= 9) {
                return {
                    status: 'Normal',
                    interpretation: 'Your cognitive assessment is within normal range.',
                    details: 'No significant cognitive concerns identified.'
                };
            } else if (score >= 6) {
                return {
                    status: 'Mild Cognitive Impairment',
                    interpretation: 'There may be some cognitive concerns.',
                    details: 'Consider follow-up with a healthcare provider.'
                };
            } else {
                return {
                    status: 'Moderate to Severe Impairment',
                    interpretation: 'Significant cognitive impairment may be present.',
                    details: 'Please consult with a healthcare provider soon.'
                };
            }
        }
    }
};

// Scoring Logic
const Scorer = {
    scoreMMSE(answers) {
        let score = 0;

        // Orientation questions
        if (answers['mmse-orientation-year']) score += 1;
        if (answers['mmse-orientation-season'] === Tests.MMSE.questions[1].correctAnswer()) score += 1;
        if (answers['mmse-orientation-date']) score += 1;
        if (answers['mmse-orientation-day'] === Tests.MMSE.questions[3].correctAnswer()) score += 1;

        // Serial 7s
        const serial = answers['mmse-attention'] || [];
        const expected = [93, 86, 79, 72, 65];
        let serialScore = 0;
        expected.forEach((num, i) => {
            if (parseInt(serial[i]) === num) serialScore++;
        });
        score += Math.min(serialScore, 5);

        // Recall
        const recalled = answers['mmse-recall'] || [];
        score += recalled.filter(w => w).length;

        // Naming
        score += (answers['mmse-naming'] || []).length;

        // Repeat phrase
        if (answers['mmse-repeat']) score += 1;

        // Three-stage command
        const commandSteps = answers['mmse-command'] || [];
        score += Math.min(commandSteps.filter(s => s).length, 3);

        // Reading
        if (answers['mmse-reading']) score += 1;

        // Writing
        if (answers['mmse-writing'] && answers['mmse-writing'].length > 5) score += 1;

        // Drawing
        if (answers['mmse-drawing']) score += 1;

        return Math.min(score, 30);
    },

    scoreMiniCog(answers) {
        let score = 0;

        // Clock drawing
        if (answers['minicog-clock']) score += 1;

        // Recall
        const recalled = answers['minicog-recall'] || [];
        score += recalled.filter(w => w).length;

        return Math.min(score, 3);
    },

    scoreSLUMS(answers) {
        let score = 0;

        // Orientation
        if (answers['slums-orientation-person']) score += 1;
        if (answers['slums-orientation-location']) score += 1;
        if (answers['slums-orientation-time']) score += 1;

        // Attention
        if (answers['slums-attention-repeat']) score += 1;

        // Backward months
        const months = answers['slums-attention-months'] || '';
        const monthsCorrect = months.toLowerCase().includes('december') &&
                               months.toLowerCase().includes('november');
        if (monthsCorrect) score += 2;

        // Delayed recall
        const recalled = answers['slums-delayed-recall'] || [];
        score += recalled.filter(w => w).length;

        // Knowledge
        if (answers['slums-knowledge']) score += 1;

        // Serial counting
        const serial = answers['slums-attention-serial'] || [];
        const expected = [17, 14, 11, 8, 5, 2];
        const serialCorrect = serial.slice(0, 6).every((num, i) => parseInt(num) === expected[i]);
        if (serialCorrect) score += 2;

        return Math.min(score, 11);
    }
};

// Test Configuration
const TestConfig = {
    getTest(testType) {
        const upper = testType.toUpperCase();
        if (upper === 'MMSE') return Tests.MMSE;
        if (upper === 'MINICOG') return Tests.MINICOG;
        if (upper === 'SLUMS') return Tests.SLUMS;
        return null;
    },

    scoreTest(testType, answers) {
        const upper = testType.toUpperCase();
        if (upper === 'MMSE') return Scorer.scoreMMSE(answers);
        if (upper === 'MINICOG') return Scorer.scoreMiniCog(answers);
        if (upper === 'SLUMS') return Scorer.scoreSLUMS(answers);
        return 0;
    }
};
