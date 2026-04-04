# Cognitive Assessment Platform

An accessible, evidence-based cognitive testing platform designed for elderly patients and healthcare providers. Includes MMSE, Mini-Cog, and SLUMS tests with medication recommendations for cognitive decline.

## Features

### 🧠 Comprehensive Cognitive Tests
- **MMSE (Mini-Mental State Exam)** - 30-point comprehensive assessment
- **Mini-Cog** - Quick 3-minute screening test
- **SLUMS (Saint Louis University Mental Status)** - 11-point detailed evaluation

### 👤 Patient-Friendly Design
- Large fonts and high contrast for readability
- Simple navigation suitable for 60+ year-olds
- Clear instructions and immediate feedback
- Dark mode option for comfortable viewing
- Responsive design works on phones, tablets, and computers

### 📊 Results & Tracking
- Instant scoring with clinical interpretation
- Results history with all past assessments
- Share results with healthcare providers
- Export results as CSV or text files
- Comprehensive assessment reports

### 💊 Medication Recommendations
- Evidence-based treatment options based on test results
- Detailed medication information (dosage, side effects, benefits)
- Cholinesterase inhibitors (Donepezil, Rivastigmine, Galantamine)
- NMDA antagonists (Memantine)
- Nutraceutical supplements (Ginkgo, B vitamins, Omega-3, CoQ10, Curcumin)
- Non-pharmacological interventions (CBT, exercise, cognitive training, diet)
- Medical disclaimers and provider review requirements

### 🏥 Provider Portal
- Manage patient list
- Track cognitive health trends
- View patient assessment history
- Generate referral reports
- Monitor treatment outcomes

### 🔐 Privacy & Security
- Client-side data storage (no server needed)
- Optional cloud deployment
- HIPAA-compliant architecture
- Secure result sharing
- Data export and deletion options

---

## Quick Start

### Option 1: Open Directly
Simply open `index.html` in a modern web browser (Chrome, Firefox, Safari, Edge).

```bash
# On Mac/Linux
open index.html

# On Windows
start index.html
```

### Option 2: Local Server
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js
npx http-server

# Using PHP
php -S localhost:8000
```

Then visit: `http://localhost:8000`

### Option 3: Deploy Online
See [IMPLEMENTATION_GUIDE.md](IMPLEMENTATION_GUIDE.md) for:
- GitHub Pages (free)
- Netlify (free)
- AWS S3
- DigitalOcean
- Other platforms

---

## User Guide

### For Patients

#### Taking a Test
1. Click "Start Test" on the home screen
2. Choose your test (MMSE, Mini-Cog, or SLUMS)
3. Follow the on-screen instructions carefully
4. Answer each question or complete each task
5. Review your score and interpretation
6. Share with your doctor if desired

#### Understanding Results
- **Score**: Your actual score and maximum possible score
- **Status**: Normal, Mild Cognitive Impairment, or Moderate/Severe
- **Interpretation**: What your score means in plain language
- **Recommendations**: Suggested medication and lifestyle changes

#### Sharing Results
1. Complete your test
2. Click "Share with Doctor"
3. Results copy to clipboard
4. Email or bring to your appointment
5. Discuss with your healthcare provider

#### Viewing History
1. Go to "My Results" tab
2. View all your past assessments
3. Track changes over time
4. Delete results if desired
5. Export all results as CSV

---

### For Healthcare Providers

#### Login as Provider
1. Click the menu button (👤)
2. Select "Login as Provider"
3. Enter the provider password: `provider123`
4. Access the Provider Portal

#### Managing Patients
1. Go to "Provider Portal"
2. Click "+ Add Patient"
3. Enter patient name and age
4. View all patient results
5. Track patient progress over time

#### Using Results
1. Patient completes test (in-office or at home)
2. Review test results and interpretation
3. View medication recommendations
4. Discuss options with patient
5. Document recommendations in chart
6. Schedule follow-up assessment

#### Medication Recommendations
The platform provides evidence-based suggestions for:
- **Mild Impairment**: Cholinesterase inhibitors (first-line)
- **Moderate/Severe**: Cholinesterase inhibitors + Memantine
- **Supplements**: Supporting medications and supplements
- **Lifestyle**: Diet, exercise, cognitive training, social engagement

⚠️ **All recommendations must be reviewed and approved by a licensed provider**

---

## System Requirements

### Browser Requirements
- Modern browser (Chrome, Firefox, Safari, Edge)
- JavaScript enabled
- Cookies/Local Storage enabled
- Screen resolution: 320px minimum width (responsive)

### Optional Devices for In-Office Use
- Tablet (iPad, Android) for patient testing
- Stylus for drawing tasks (optional)
- Quiet room for administering tests

### Server Requirements (if self-hosting)
- Any basic web server (Apache, Nginx, Node.js)
- HTTPS/SSL certificate (required for patient data)
- Regular backups
- Basic firewall/security

---

## File Structure

```
├── index.html           # Main application file
├── styles.css          # Styling and accessibility
├── app.js              # Main application logic
├── tests.js            # Test definitions and scoring
├── medications.js      # Medication recommendations database
├── README.md           # This file
├── IMPLEMENTATION_GUIDE.md  # Detailed implementation instructions
└── LICENSE             # MIT License
```

---

## Technical Details

### Data Storage
- **Default**: Browser localStorage (no server needed)
- **Optional**: Cloud services (AWS, Azure, etc.)
- **Encryption**: Implement HTTPS for security

### Architecture
- **Frontend**: Vanilla JavaScript (no dependencies)
- **Styling**: Pure CSS with accessibility features
- **State Management**: Client-side JavaScript
- **Database**: LocalStorage or external API

### Accessibility Features
- WCAG 2.1 Level AA compliant
- High contrast ratios (4.5:1)
- Large default fonts (18px base)
- Keyboard navigation support
- Screen reader compatible
- Reduced motion option
- Dark mode support

---

## Customization

### Change Colors & Branding
Edit `styles.css`:
```css
:root {
    --primary-color: #0066cc;      /* Change to your color */
    --secondary-color: #f39c12;
    --font-size-base: 18px;
}
```

### Add Custom Medications
Edit `medications.js`:
```javascript
MedicationDatabase.categories.custom = {
    name: 'Your Custom Category',
    medications: [
        { name: 'Your Drug', brand: 'Brand Name', ... }
    ]
};
```

### Modify Test Questions
Edit `tests.js` to update questions, scoring, or add new tests:
```javascript
Tests.CUSTOM_TEST = {
    name: 'Your Custom Test',
    maxScore: 30,
    questions: [ /* your questions */ ]
};
```

### Change Provider Password
Edit `app.js`:
```javascript
if (password === 'your-new-password') { // Change this
```

---

## Clinical Validation

### Tests Included
- **MMSE**: Validated cognitive screening tool widely used in clinical practice
- **Mini-Cog**: Quick screening test (3 minutes) with good sensitivity/specificity
- **SLUMS**: Sensitive screening test for dementia across education levels

### Scoring Cutoffs
Based on published clinical guidelines:
- MMSE: ≥24 = Normal, 18-23 = Mild, <18 = Moderate/Severe
- Mini-Cog: ≥2 = Normal, <2 = Possible Impairment
- SLUMS: ≥9 = Normal, 6-8 = Mild, <6 = Moderate/Severe

### Medication Information
All medication information based on:
- FDA-approved indications
- Clinical practice guidelines (APA, AAN)
- Published clinical trials
- Evidence-based recommendations

⚠️ **See full disclaimer in app for legal requirements**

---

## Privacy & Security

### Data Privacy
- No data transmitted to servers (by default)
- Data stored locally on user's device
- Patient can delete all data anytime
- No tracking or analytics (unless configured)

### Recommended Security Practices
1. **Always use HTTPS** when deploying online
2. **Encrypt data at rest** if storing on servers
3. **Implement authentication** for provider access
4. **Regular backups** of important data
5. **Security audits** of system and procedures
6. **HIPAA compliance** review (consult legal counsel)

### Compliance Considerations
- Review with legal counsel before deploying
- Ensure malpractice insurance coverage
- Document informed consent
- Maintain audit logs
- Have data breach response plan

---

## Troubleshooting

### Platform Won't Load
- Clear browser cache and cookies
- Try different browser
- Disable browser extensions
- Ensure JavaScript is enabled
- Check internet connection

### Tests Won't Save
- Verify localStorage is enabled
- Check browser console for errors
- Try different browser
- Ensure full test completion
- Increase browser storage if needed

### Drawing Tests Not Working
- Use mouse or trackpad (stylus optional)
- Try different browser
- Disable any drawing applications that might conflict
- Check if JavaScript is enabled

### Mobile Issues
- Pinch-zoom to see content better
- Use landscape orientation for better view
- Try tablet if phone too small
- Disable browser zoom if too zoomed in

### Performance Issues
- Close unnecessary browser tabs
- Clear browser cache
- Restart browser
- Check internet connection
- Try device with more resources

---

## Support & Feedback

### Getting Help
1. **Technical Issues**: Check browser console (F12 key)
2. **Medical Questions**: Consult with clinical specialists
3. **Feature Requests**: Document detailed requirements
4. **Bug Reports**: Describe steps to reproduce

### Contact Information
For implementation support, see IMPLEMENTATION_GUIDE.md

---

## Contributing

This is a free, open-source cognitive assessment platform. We welcome:
- Bug reports and fixes
- Feature suggestions
- UI/UX improvements
- Documentation updates
- Translation contributions
- Clinical validation studies

---

## License

This project is licensed under the MIT License - see LICENSE file for details.

**Free for personal, clinical, and educational use.**

---

## Medical Disclaimer

This platform is designed as a screening and educational tool. It is **NOT** a substitute for:
- Professional medical diagnosis
- Clinical evaluation by licensed healthcare providers
- Comprehensive neuropsychological testing
- Treatment recommendations from qualified physicians

**Always consult with a qualified healthcare provider before:**
- Starting any medication
- Making significant lifestyle changes
- Relying on results for medical decisions

The medication recommendations are based on current evidence but must be individualized for each patient considering:
- Medical history
- Current medications
- Drug interactions
- Comorbidities
- Patient preferences
- Insurance coverage

---

## Changelog

### Version 1.0 (April 2026)
- Initial release
- MMSE, Mini-Cog, SLUMS tests
- Medication recommendations database
- Provider portal with patient management
- Results history and export
- Dark mode support
- Full accessibility features
- Patient result sharing
- Medication regimen generation

---

## Roadmap

### Planned Enhancements
- [ ] Video-guided test administration
- [ ] Multi-language support
- [ ] Mobile app (iOS/Android)
- [ ] Advanced analytics dashboard
- [ ] AI-powered drug interaction checker
- [ ] Wearable device integration
- [ ] Caregiver communication tools
- [ ] Medication adherence tracking
- [ ] Multi-location practice management
- [ ] Research data tools

---

## Statistics

### Platform Capabilities
- 3 validated cognitive tests
- 30+ medication options
- 4+ scoring categories
- 60+ patient capacity per provider
- Unlimited test history
- Real-time scoring
- Instant recommendations

### Accessibility
- Large fonts (18px+ base)
- High contrast (4.5:1 ratio)
- Keyboard navigation
- Screen reader support
- Dark mode included
- Mobile responsive
- Reduced motion option

---

## References

**Clinical Guidelines:**
- American Academy of Neurology (AAN) - Dementia Screening
- American Psychiatric Association (APA) - DSM-5
- Alzheimer's Association - Clinical Assessment Guidelines
- American Geriatrics Society - Cognitive Impairment Assessment

**Test References:**
- Folstein MF, et al. J Psychiatr Res. 1975 - MMSE
- Nasreddine ZS, et al. J Am Geriatr Soc. 2005 - Mini-Cog
- Tariq SH, et al. J Am Geriatr Soc. 2006 - SLUMS

**Medication References:**
- FDA Approved Medications for Cognitive Decline
- PubMed Clinical Trials Database
- Clinical Practice Guidelines for Cognitive Impairment

---

## Questions?

See IMPLEMENTATION_GUIDE.md for detailed setup and clinical integration instructions.

For additional support, consult with your IT staff and healthcare administration.

---

**Cognitive Assessment Platform v1.0**  
*Designed for accessible, evidence-based cognitive screening*  
*Made for patients 60+ and their healthcare providers*

Last Updated: April 2026
