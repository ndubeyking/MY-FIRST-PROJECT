// ===========================
// Cognitive Decline Medication Database
// Evidence-Based Recommendations
// ===========================

const MedicationDatabase = {
    disclaimer: `
        ⚠️ IMPORTANT DISCLAIMER:
        This information is for educational purposes only and should NOT be used as medical advice.
        All medication recommendations must be reviewed and approved by a licensed healthcare provider.
        Individual patient factors, other medications, and comorbidities must be considered.
        Please consult with a physician before starting any medication.
    `,

    categories: {
        cholinesteraseInhibitors: {
            name: 'Cholinesterase Inhibitors',
            description: 'Increases acetylcholine levels in the brain',
            indications: 'Mild to moderate cognitive impairment',
            medications: [
                {
                    name: 'Donepezil',
                    brand: 'Aricept',
                    dosage: '5-10 mg once daily',
                    indication: 'Mild to moderate cognitive decline',
                    benefits: 'Memory improvement, slowed decline',
                    sideEffects: 'Nausea, diarrhea, bradycardia, syncope',
                    contraindications: 'Sick sinus syndrome, AV block',
                    notes: 'Most commonly used first-line therapy',
                    evidence: 'Strong evidence of efficacy',
                    onset: '4-6 weeks for full effect'
                },
                {
                    name: 'Rivastigmine',
                    brand: 'Exelon',
                    dosage: '1.5-6 mg twice daily (oral) or 4.6-13.3 mg daily (patch)',
                    indication: 'Mild to moderate cognitive decline',
                    benefits: 'Memory and attention improvement',
                    sideEffects: 'GI upset, dizziness, weight loss, tremor',
                    contraindications: 'Severe renal or hepatic impairment',
                    notes: 'Can be given as transdermal patch',
                    evidence: 'Moderate evidence of efficacy',
                    onset: '2-3 months for full effect'
                },
                {
                    name: 'Galantamine',
                    brand: 'Razadyne',
                    dosage: '8-12 mg twice daily',
                    indication: 'Mild to moderate cognitive decline',
                    benefits: 'Enhanced memory and cognitive function',
                    sideEffects: 'Nausea, vomiting, bradycardia',
                    contraindications: 'Severe renal or hepatic impairment',
                    notes: 'Also has nicotinic receptor agonist activity',
                    evidence: 'Moderate evidence of efficacy',
                    onset: '2-4 weeks for improvement'
                }
            ]
        },

        nmda: {
            name: 'NMDA Receptor Antagonists',
            description: 'Regulates glutamate activity in the brain',
            indications: 'Moderate to severe cognitive impairment',
            medications: [
                {
                    name: 'Memantine',
                    brand: 'Namenda',
                    dosage: '5-20 mg daily (divided doses)',
                    indication: 'Moderate to severe cognitive decline',
                    benefits: 'Slows cognitive decline, improves function',
                    sideEffects: 'Dizziness, headache, confusion (initially)',
                    contraindications: 'Severe renal impairment',
                    notes: 'Can be combined with cholinesterase inhibitors',
                    evidence: 'Moderate evidence for benefit',
                    onset: '4-8 weeks for optimal effect'
                }
            ]
        },

        supplements: {
            name: 'Nutraceutical Supplements',
            description: 'Evidence-based nutritional support',
            indications: 'Mild cognitive decline, preventive',
            medications: [
                {
                    name: 'Ginkgo Biloba',
                    brand: 'Various',
                    dosage: '120-240 mg daily (divided doses)',
                    indication: 'Mild cognitive impairment, age-related decline',
                    benefits: 'Improved memory and attention',
                    sideEffects: 'Bleeding risk (rare), GI upset',
                    contraindications: 'Bleeding disorders, on anticoagulants',
                    notes: 'Standardized extract recommended',
                    evidence: 'Mixed evidence, mild benefit',
                    onset: '4-6 weeks'
                },
                {
                    name: 'Vitamin B Complex (B6, B12, Folate)',
                    brand: 'Various',
                    dosage: 'B6: 2-3 mg, B12: 500 mcg, Folate: 400 mcg daily',
                    indication: 'Prevention of cognitive decline',
                    benefits: 'Reduces homocysteine levels, supports cognition',
                    sideEffects: 'Generally well-tolerated',
                    contraindications: 'Vitamin B6 neuropathy with high doses',
                    notes: 'More evidence for prevention than treatment',
                    evidence: 'Moderate preventive evidence',
                    onset: '8-12 weeks'
                },
                {
                    name: 'Omega-3 Fatty Acids (DHA/EPA)',
                    brand: 'Various',
                    dosage: '1000-2000 mg daily (combined DHA/EPA)',
                    indication: 'Mild cognitive decline, prevention',
                    benefits: 'Supports brain health, reduces inflammation',
                    sideEffects: 'Fishy aftertaste, GI upset',
                    contraindications: 'Bleeding disorders',
                    notes: 'Plant-based sources available for vegans',
                    evidence: 'Moderate preventive evidence',
                    onset: '8-12 weeks'
                },
                {
                    name: 'CoQ10',
                    brand: 'Various',
                    dosage: '100-300 mg daily',
                    indication: 'Mild cognitive decline, as adjunct therapy',
                    benefits: 'Antioxidant, mitochondrial support',
                    sideEffects: 'Generally well-tolerated, rare sleep issues',
                    contraindications: 'Few, generally safe',
                    notes: 'May help reduce statin-induced cognitive issues',
                    evidence: 'Limited but promising evidence',
                    onset: '6-8 weeks'
                },
                {
                    name: 'Curcumin (Turmeric Extract)',
                    brand: 'Various',
                    dosage: '500-2000 mg daily',
                    indication: 'Prevention and early cognitive decline',
                    benefits: 'Anti-inflammatory, antioxidant',
                    sideEffects: 'GI upset, blood thinning at high doses',
                    contraindications: 'Bleeding disorders, on anticoagulants',
                    notes: 'Bioavailability enhanced with black pepper',
                    evidence: 'Emerging evidence of benefit',
                    onset: '4-8 weeks'
                }
            ]
        },

        other: {
            name: 'Other Therapeutic Options',
            description: 'Additional evidence-based approaches',
            indications: 'Adjunct to medication therapy',
            medications: [
                {
                    name: 'Cognitive Behavioral Therapy',
                    brand: 'Non-pharmacological',
                    dosage: '1-2 sessions per week',
                    indication: 'All stages of cognitive decline',
                    benefits: 'Improves coping, reduces depression/anxiety',
                    sideEffects: 'None',
                    contraindications: 'Severe cognitive impairment',
                    notes: 'Should be combined with medication when appropriate',
                    evidence: 'Strong evidence of benefit',
                    onset: '4-6 weeks'
                },
                {
                    name: 'Cognitive Training Programs',
                    brand: 'Various (CogniFit, Lumosity, BrainHQ)',
                    dosage: '30-60 minutes, 3-5 times per week',
                    indication: 'Mild cognitive impairment, prevention',
                    benefits: 'Maintains cognitive reserve, improves function',
                    sideEffects: 'None',
                    contraindications: 'Severe cognitive impairment',
                    notes: 'Most effective when combined with physical exercise',
                    evidence: 'Moderate evidence of benefit',
                    onset: '4-12 weeks'
                },
                {
                    name: 'Physical Exercise',
                    brand: 'Non-pharmacological',
                    dosage: '150 minutes moderate activity per week',
                    indication: 'Prevention and all stages',
                    benefits: 'Improves blood flow, neuroplasticity',
                    sideEffects: 'None',
                    contraindications: 'Active cardiac disease',
                    notes: 'Aerobic exercise most beneficial for cognition',
                    evidence: 'Strong evidence of cognitive benefit',
                    onset: '4-8 weeks'
                },
                {
                    name: 'Mediterranean Diet',
                    brand: 'Non-pharmacological',
                    dosage: 'Daily adherence',
                    indication: 'Prevention and all stages',
                    benefits: 'Reduced cognitive decline risk',
                    sideEffects: 'None',
                    contraindications: 'None',
                    notes: 'Rich in antioxidants and anti-inflammatory foods',
                    evidence: 'Strong preventive evidence',
                    onset: '8-12 weeks'
                }
            ]
        },

        antiAmyloid: {
            name: 'Anti-Amyloid Monoclonal Antibodies',
            description: 'Targets amyloid-beta pathology in the brain',
            indications: 'Early symptomatic cognitive decline with amyloid pathology',
            medications: [
                {
                    name: 'Lecanemab',
                    brand: 'Leqembi',
                    dosage: '10 mg/kg IV infusion every 2 weeks (dose escalation protocol)',
                    indication: 'Mild cognitive impairment or mild dementia stage (early symptomatic Alzheimer\'s disease) with confirmed amyloid pathology',
                    benefits: 'Slows cognitive decline by ~27% over 18 months in mild stage',
                    sideEffects: 'AMYLOID-RELATED IMAGING ABNORMALITIES (ARIA): microhemorrhages, brain microinfarcts, amyloid-related transient symptoms',
                    contraindications: 'APOE4/APOE4 genotype (higher ARIA risk), MRI findings of microhemorrhages, clinical stroke history, anticoagulation use',
                    notes: 'FDA approved 2023. Requires baseline amyloid PET or CSF biomarker confirmation',
                    evidence: 'Strong evidence (Phase 3 trial data)',
                    onset: '4-6 months for clinical effect',
                    inclusionCriteria: [
                        'Age 50-90 years',
                        'Mild cognitive impairment (MCI) or mild dementia (MMSE 24-30)',
                        'Confirmed amyloid-beta pathology (PET scan or CSF biomarker)',
                        'MRI without significant cerebral microhemorrhages',
                        'Not on anticoagulation therapy',
                        'Able to commit to biweekly infusions for 18 months'
                    ],
                    exclusionCriteria: [
                        'APOE4 homozygous genotype (relative contraindication)',
                        'History of stroke or TIA',
                        'Current anticoagulation or antiplatelet therapy',
                        'More than 4 microhemorrhages on baseline MRI',
                        'Any macrohemorrhage on MRI',
                        'Cortical superficial siderosis',
                        'Moderate to severe cognitive decline (MMSE <24)',
                        'Significant vascular disease',
                        'Recent head trauma or brain surgery'
                    ]
                },
                {
                    name: 'Aducanumab',
                    brand: 'Aduhelm',
                    dosage: '3-10 mg/kg IV infusion monthly',
                    indication: 'Early symptomatic cognitive decline with amyloid pathology',
                    benefits: 'Unclear efficacy - controversial; may slow decline in early stages',
                    sideEffects: 'ARIA (microhemorrhages, brain microinfarcts), headache, infusion reactions',
                    contraindications: 'APOE4 homozygosity, microhemorrhages, anticoagulation',
                    notes: 'FDA approval controversial. Medicare coverage limited. Use with caution.',
                    evidence: 'Weak evidence (mixed trial results)',
                    onset: '6-12 months',
                    inclusionCriteria: [
                        'Age 50+ years',
                        'Mild cognitive impairment or mild dementia',
                        'Confirmed amyloid pathology',
                        'MRI without significant microhemorrhages',
                        'Willing to accept uncertain efficacy'
                    ],
                    exclusionCriteria: [
                        'APOE4/APOE4 genotype',
                        'Anticoagulation therapy',
                        'Significant microhemorrhages or macrohemorrhages',
                        'Moderate-severe dementia'
                    ]
                },
                {
                    name: 'Donanemab',
                    brand: 'Kisunla',
                    dosage: '700 mg IV infusion at weeks 0 and 4, then monthly (dose adjustment based on amyloid levels)',
                    indication: 'Mild cognitive impairment or mild dementia with amyloid pathology',
                    benefits: '35% slowing of cognitive decline in early stages (preliminary data)',
                    sideEffects: 'ARIA (microhemorrhages, brain microinfarcts), amyloid-related transient symptoms',
                    contraindications: 'APOE4 homozygosity (relative), MRI findings of microhemorrhages',
                    notes: 'FDA approved 2024. More selective for certain amyloid conformers. May have better safety profile than lecanemab.',
                    evidence: 'Strong evidence (Phase 3 trial data - ongoing)',
                    onset: '2-4 months',
                    inclusionCriteria: [
                        'Age 50+ years',
                        'Mild cognitive impairment (MCI) or mild dementia (MMSE 20-30)',
                        'Confirmed amyloid-beta pathology (PET or CSF)',
                        'MRI without significant microhemorrhages (0-4 microhemorrhages acceptable)',
                        'Not on anticoagulation',
                        'Able to commit to regular infusions',
                        'Normal renal function'
                    ],
                    exclusionCriteria: [
                        'APOE4 homozygous genotype (relative contraindication)',
                        'History of stroke or TIA',
                        'Anticoagulation or dual antiplatelet therapy',
                        '>4 cerebral microhemorrhages',
                        'Any macrohemorrhage',
                        'Cortical superficial siderosis',
                        'Moderate or severe dementia',
                        'Significant cerebrovascular disease',
                        'eGFR <30 mL/min/1.73m2 (severe renal impairment)'
                    ]
                }
            ]
        }
    },
    },

    generateRegimen: function(testScore, maxScore, severity) {
        let regimen = {
            severity: severity,
            recommendations: [],
            lifestyle: [],
            followUp: null,
            disclaimer: this.disclaimer,
            amyloidNote: null
        };

        if (severity === 'Normal' || severity === 'No Impairment') {
            regimen.recommendations = [
                {
                    category: 'Prevention',
                    description: 'Maintain cognitive health with preventive strategies',
                    suggested: [
                        this.categories.supplements.medications[1], // B Complex
                        this.categories.supplements.medications[2], // Omega-3
                        this.categories.other.medications[2], // Exercise
                        this.categories.other.medications[3]  // Mediterranean Diet
                    ]
                }
            ];
            regimen.lifestyle = [
                'Regular physical exercise (150 min/week)',
                'Mediterranean diet adherence',
                'Cognitive activities (reading, puzzles, learning)',
                'Social engagement and mental stimulation',
                'Quality sleep (7-9 hours/night)',
                'Stress management and relaxation techniques',
                'Regular cognitive assessments annually'
            ];
            regimen.followUp = 'Annual cognitive assessment';
        }
        else if (severity === 'Mild Cognitive Impairment') {
            regimen.recommendations = [
                {
                    category: 'First-Line Pharmacotherapy',
                    description: 'Recommended medications for mild cognitive decline',
                    priority: 'HIGH',
                    suggested: [
                        this.categories.cholinesteraseInhibitors.medications[0] // Donepezil
                    ]
                },
                {
                    category: 'Anti-Amyloid Therapy (If Eligible)',
                    description: 'For early symptomatic cognitive decline with confirmed amyloid pathology',
                    priority: 'HIGH',
                    suggested: [
                        this.categories.antiAmyloid.medications[2], // Donanemab (newest, better safety profile)
                        this.categories.antiAmyloid.medications[0]  // Lecanemab (FDA approved 2023)
                    ]
                },
                {
                    category: 'Adjunct Therapy',
                    description: 'Supportive therapies to enhance outcomes',
                    priority: 'MEDIUM',
                    suggested: [
                        this.categories.supplements.medications[0], // Ginkgo
                        this.categories.supplements.medications[1], // B Complex
                        this.categories.supplements.medications[2]  // Omega-3
                    ]
                },
                {
                    category: 'Non-Pharmacological',
                    description: 'Behavioral and lifestyle interventions',
                    priority: 'HIGH',
                    suggested: [
                        this.categories.other.medications[1], // Cognitive Training
                        this.categories.other.medications[2], // Exercise
                        this.categories.other.medications[3]  // Mediterranean Diet
                    ]
                }
            ];
            regimen.amyloidNote = 'Anti-amyloid monoclonal antibodies (lecanemab, donanemab) are recommended for patients with CONFIRMED AMYLOID PATHOLOGY on PET imaging or CSF biomarkers. Genetic testing (APOE4) and MRI screening for microhemorrhages are REQUIRED before starting these therapies due to risk of ARIA (amyloid-related imaging abnormalities).';
            regimen.lifestyle = [
                'Prescription cognitive training programs',
                'Regular aerobic exercise (150+ min/week)',
                'Mediterranean diet adherence',
                'Cognitive behavioral therapy (if depression present)',
                'Sleep optimization and management',
                'Vascular risk factor control (BP, cholesterol, diabetes)',
                'Social engagement and meaningful activities',
                'Reduce alcohol consumption',
                'Consider amyloid biomarker testing (PET or CSF) - REQUIRED for anti-amyloid therapy'
            ];
            regimen.followUp = 'Cognitive assessment every 6 months; Medication review at 4-6 weeks; Amyloid imaging evaluation for anti-amyloid therapy eligibility';
        }
        else {
            // Moderate to Severe
            regimen.recommendations = [
                {
                    category: 'First-Line Pharmacotherapy',
                    description: 'Recommended medications for moderate-severe cognitive decline',
                    priority: 'HIGH',
                    suggested: [
                        this.categories.cholinesteraseInhibitors.medications[0], // Donepezil
                        this.categories.nmda.medications[0] // Memantine
                    ]
                },
                {
                    category: 'Alternative/Combination Options',
                    description: 'If first-line not tolerated',
                    priority: 'MEDIUM',
                    suggested: [
                        this.categories.cholinesteraseInhibitors.medications[1], // Rivastigmine
                        this.categories.cholinesteraseInhibitors.medications[2]  // Galantamine
                    ]
                },
                {
                    category: 'Supportive Supplements',
                    description: 'To maximize therapeutic benefit',
                    priority: 'MEDIUM',
                    suggested: [
                        this.categories.supplements.medications[1], // B Complex
                        this.categories.supplements.medications[3]  // CoQ10
                    ]
                },
                {
                    category: 'Non-Pharmacological',
                    description: 'Essential supportive care',
                    priority: 'HIGH',
                    suggested: [
                        this.categories.other.medications[0], // CBT
                        this.categories.other.medications[2]  // Exercise (modified)
                    ]
                }
            ];
            regimen.amyloidNote = 'Anti-amyloid monoclonal antibodies are NOT recommended for moderate-severe cognitive decline. These therapies are intended for early symptomatic stages (MCI or mild dementia) only. Focus on symptomatic treatment and quality of life.';
            regimen.lifestyle = [
                'Caregiver support and education',
                'Modified exercise program (tai chi, walking)',
                'Structured daily routine',
                'Safety assessment and home modifications',
                'Addressing behavioral symptoms',
                'Nutritional support and swallowing assessment if needed',
                'Regular medical monitoring',
                'Advanced care planning discussions',
                'Support groups and counseling'
            ];
            regimen.followUp = 'Monthly medication monitoring; Cognitive assessment every 3 months';
        }

        return regimen;
    }
};

// Helper function to create regimen display
function formatMedicationRegimen(regimen) {
    let html = `
        <div style="background: #fff3cd; border: 2px solid #ffc107; padding: var(--spacing-lg); border-radius: var(--border-radius); margin-bottom: var(--spacing-lg);">
            <h4 style="color: #856404; margin: 0;">⚠️ MEDICAL DISCLAIMER</h4>
            <p style="color: #856404; margin: var(--spacing-sm) 0 0 0; font-size: var(--font-size-sm);">
                This information is for educational purposes only. All recommendations must be reviewed and approved by a licensed healthcare provider.
                <br><strong>Anti-amyloid therapies require confirmed amyloid pathology, genetic testing, and baseline neuroimaging before initiation.</strong>
            </p>
        </div>`;

        <div style="background: var(--gray-light); padding: var(--spacing-lg); border-radius: var(--border-radius); margin-bottom: var(--spacing-lg);">
            <h3 style="color: var(--primary-color); margin-bottom: var(--spacing-md);">Severity Level: ${regimen.severity}</h3>
            <p style="color: var(--gray-dark); margin: 0;">
                Based on your assessment results, the following evidence-based interventions are suggested for discussion with your healthcare provider.
            </p>
        </div>
    `;

    // Anti-Amyloid Note
    if (regimen.amyloidNote) {
        html += `
            <div style="background: #f3e5f5; border: 2px solid #7b1fa2; border-radius: var(--border-radius); padding: var(--spacing-lg); margin-bottom: var(--spacing-lg);">
                <h3 style="color: #7b1fa2; margin-top: 0;">🔬 Anti-Amyloid Therapies - Important Requirements</h3>
                <p style="color: #4a148c; font-size: 15px; line-height: 1.8; margin: 0;">
                    ${regimen.amyloidNote}
                </p>
            </div>
        `;
    }

    // Medication Recommendations
    if (regimen.recommendations && regimen.recommendations.length > 0) {
        html += `<h3 style="color: var(--primary-color); margin: var(--spacing-lg) 0 var(--spacing-md) 0;">Medication Recommendations</h3>`;

        regimen.recommendations.forEach((group) => {
            html += `
                <div style="border: 2px solid var(--primary-color); border-radius: var(--border-radius); padding: var(--spacing-lg); margin-bottom: var(--spacing-lg);">
                    <h4 style="color: var(--primary-color); margin: 0 0 var(--spacing-sm) 0;">
                        ${group.category} ${group.priority ? `<span style="background: ${group.priority === 'HIGH' ? '#dc3545' : '#ffc107'}; color: white; padding: 2px 8px; border-radius: 4px; font-size: 12px; font-weight: 600;">${group.priority}</span>` : ''}
                    </h4>
                    <p style="color: var(--gray-dark); margin: 0 0 var(--spacing-md) 0;">${group.description}</p>

                    ${group.suggested.map(med => `
                        <div style="background: white; padding: var(--spacing-md); border-radius: var(--border-radius); margin-bottom: var(--spacing-md); border-left: 4px solid var(--primary-color);">
                            <h5 style="color: var(--primary-color); margin: 0 0 var(--spacing-sm) 0;">
                                ${med.name}
                                ${med.brand ? `<span style="font-size: 14px; color: var(--gray-dark);"> (${med.brand})</span>` : ''}
                            </h5>
                            <div style="display: grid; gap: var(--spacing-sm); font-size: 14px;">
                                <div><strong>Dosage:</strong> ${med.dosage}</div>
                                <div><strong>Benefits:</strong> ${med.benefits}</div>
                                <div><strong>Onset of Effect:</strong> ${med.onset}</div>
                                ${med.sideEffects ? `<div style="color: #dc3545;"><strong>Possible Side Effects:</strong> ${med.sideEffects}</div>` : ''}
                                ${med.contraindications ? `<div style="color: #ffc107;"><strong>Contraindications:</strong> ${med.contraindications}</div>` : ''}
                                ${med.notes ? `<div style="background: #e8f4f8; padding: var(--spacing-sm); border-radius: 4px; color: var(--primary-color);"><strong>Notes:</strong> ${med.notes}</div>` : ''}
                                ${med.evidence ? `<div><strong>Evidence:</strong> ${med.evidence}</div>` : ''}

                                ${med.inclusionCriteria ? `
                                    <div style="background: #e8f5e9; padding: var(--spacing-sm); border-radius: 4px; margin-top: var(--spacing-sm);">
                                        <strong style="color: #1b5e20;">✓ Inclusion Criteria:</strong>
                                        <ul style="margin: 5px 0 0 20px; color: #1b5e20;">
                                            ${med.inclusionCriteria.map(c => `<li style="font-size: 13px;">${c}</li>`).join('')}
                                        </ul>
                                    </div>
                                ` : ''}

                                ${med.exclusionCriteria ? `
                                    <div style="background: #ffebee; padding: var(--spacing-sm); border-radius: 4px; margin-top: var(--spacing-sm);">
                                        <strong style="color: #b71c1c;">✗ Exclusion Criteria:</strong>
                                        <ul style="margin: 5px 0 0 20px; color: #b71c1c;">
                                            ${med.exclusionCriteria.map(c => `<li style="font-size: 13px;">${c}</li>`).join('')}
                                        </ul>
                                    </div>
                                ` : ''}
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
        });
    }

    // Lifestyle Recommendations
    if (regimen.lifestyle && regimen.lifestyle.length > 0) {
        html += `
            <h3 style="color: var(--primary-color); margin: var(--spacing-lg) 0 var(--spacing-md) 0;">Lifestyle & Behavioral Recommendations</h3>
            <div style="background: white; border: 2px solid var(--gray-medium); border-radius: var(--border-radius); padding: var(--spacing-lg);">
                <ul style="list-style: none; padding: 0; margin: 0;">
                    ${regimen.lifestyle.map(item => `
                        <li style="padding: var(--spacing-md); border-bottom: 1px solid var(--gray-light); display: flex; gap: var(--spacing-md);">
                            <span style="color: var(--success-color); font-weight: 700; min-width: 24px;">✓</span>
                            <span>${item}</span>
                        </li>
                    `).join('')}
                </ul>
            </div>
        `;
    }

    // Follow-up
    if (regimen.followUp) {
        html += `
            <div style="background: #d4edda; border: 2px solid #28a745; border-radius: var(--border-radius); padding: var(--spacing-lg); margin-top: var(--spacing-lg);">
                <h4 style="color: #155724; margin-bottom: var(--spacing-md);">📋 Follow-up Plan</h4>
                <p style="color: #155724; margin: 0;">${regimen.followUp}</p>
            </div>
        `;
    }

    html += `
        <div style="background: #f8d7da; border: 2px solid #f5c6cb; border-radius: var(--border-radius); padding: var(--spacing-lg); margin-top: var(--spacing-lg);">
            <h4 style="color: #721c24; margin-bottom: var(--spacing-md);">📞 Important Notes</h4>
            <ul style="color: #721c24; padding-left: var(--spacing-lg); margin: 0;">
                <li>Always consult with your physician before starting any medication</li>
                <li>Individual patient factors must be considered in treatment decisions</li>
                <li>Medication combinations should be reviewed for interactions</li>
                <li>Regular monitoring for efficacy and side effects is essential</li>
                <li>Dosage adjustments may be needed based on tolerance and response</li>
            </ul>
        </div>
    `;

    return html;
}
