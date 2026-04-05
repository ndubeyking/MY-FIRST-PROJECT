# 💰 Finance Manager Pro
**Smart Personal Finance & Investment Management Platform**

A user-friendly web application that helps you manage your finances, track investments, and get personalized guidance on money market fund investments with intelligent weekly screening.

---

## ✨ Key Features

### 📊 Dashboard
- **Net Worth Tracking**: Real-time total net worth calculation
- **Asset Allocation Chart**: Visual breakdown of your investments by type
- **Quick Overview**: At-a-glance view of all asset categories
- **Monthly Savings Goal**: Track progress toward your savings targets
- **Performance Metrics**: Year-to-date returns and ROI calculations

### 💼 Investment Management
- **Multiple Asset Types**: Stocks, Money Market Funds, Bonds, ETFs, Mutual Funds, Cryptocurrency
- **Real-Time Calculations**: Automatic gain/loss and percentage return calculations
- **Investment Details**: Track purchase date, notes, and current valuations
- **Easy Management**: Add, view, and delete investments with a simple interface

### 📈 Money Market Fund Advisor
**Personalized Investment Recommendations**
- Interactive risk assessment quiz to understand your financial profile
- Tailored recommendations based on:
  - Emergency fund status
  - Investment timeline
  - Experience level

**Money Market Fund Research**
- Research on top-performing MM funds including:
  - **Vanguard Federal Money Market Fund** - 5.0-5.3% yield, 0.16% fee
  - **Fidelity Treasury Money Market Fund** - 4.8-5.1% yield, 0.42% fee
  - **SPDR Portfolio S&P 500 Money Market ETF** - 4.9-5.2% yield, 0.05% fee
  - **iShares Ultra Short-Term Treasury Bond ETF** - 5.1-5.4% yield, 0.05% fee

**Investment Strategies**
- Emergency fund allocation (3-6 months expenses)
- Short-term goals (3-12 months)
- Medium-term growth (1-3 years)
- Long-term wealth building (3+ years)

### 📅 Weekly Investment Screening
**Automated Intelligence**
- **Automatic Weekly Analysis**: Intelligently screens your investments every week
- **MM Fund Performance Research**: Continuously monitors best-performing money market funds
- **Investment Insights**: Receives actionable recommendations based on current market conditions
- **Rate Environment Monitoring**: Alerts when rates are favorable for MM fund investments
- **Notification System**: Get notified when screening analysis is complete

**Screening Provides**
- Current MM fund yields and performance rankings
- Comparison of expense ratios across funds
- Recommendations to optimize your MM fund allocation
- Tips for maximizing compound growth

### 💰 Budget Management
- **Income & Expense Tracking**: Categorize income and all expense types
- **Budget Summary**: See total income, expenses, and remaining balance
- **Category Breakdown**: View spending by housing, food, utilities, healthcare, etc.
- **Monthly Analysis**: Understand where your money goes each month

### ⚙️ Settings & Preferences
- **Dark Mode**: Comfortable viewing in any lighting condition
- **Currency Support**: Choose between USD, EUR, GBP, CAD
- **Data Management**:
  - Export all data as JSON
  - Import from backup files
  - Clear all data securely

---

## 🚀 Getting Started

### Quick Start
1. Open `index.html` in a modern web browser
2. Start by exploring the Dashboard tab
3. Go to MM Fund Advisor for personalized investment guidance
4. Add your investments to begin tracking
5. Set up your monthly budget

### Local Server (Recommended)
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js
npx http-server

# Using PHP
php -S localhost:8000
```

Then visit: `http://localhost:8000`

---

## 💡 How to Use

### Adding Investments
1. Click "Investments" tab
2. Click "+ Add Investment"
3. Enter investment details:
   - Name (e.g., "Apple Stock", "MM Fund")
   - Type (Stock, Bond, Money Market Fund, etc.)
   - Amount invested
   - Current value
   - Purchase date
   - Optional notes
4. Click "Save Investment"

### Getting MM Fund Recommendations
1. Click "MM Fund Advisor" tab
2. Complete the 3-question assessment:
   - How much emergency fund do you have?
   - When do you need this money?
   - Your investment experience level
3. Click "Get My Recommendations"
4. Review personalized strategy and fund suggestions

### Using Weekly Screening
- **Automatic**: Screening runs every week automatically in the background
- **Results**: Stored locally for your review
- **Insights**: Check after a week for market condition updates
- **No Action Needed**: Simply benefits from continuous monitoring

### Managing Your Budget
1. Click "Budget" tab
2. Click "+ Add Item"
3. Select category and enter amount
4. View real-time budget summary

---

## 📱 Platform Features

### Responsive Design
- Works on desktop, tablet, and mobile
- Touch-friendly interface
- Optimized layouts for all screen sizes

### Privacy & Security
- **Client-Side Storage**: All data stays on your device
- **No Cloud Required**: Works offline completely
- **Local Storage**: Automatically saved to browser
- **Data Control**: Export or delete anytime

### Data Management
- **Automatic Saving**: Changes saved instantly
- **Export Backup**: Download JSON file anytime
- **Import Recovery**: Restore from backup file
- **No Account Needed**: Zero registration required

---

## 🎯 Investment Strategies by Goal

### 🏠 Emergency Fund
- **Allocation**: 3-6 months of living expenses
- **Best For**: Vanguard Federal or Fidelity Treasury MM Funds
- **Returns**: 5.0-5.3%
- **Access**: 1-2 business days

### 🎯 Short-Term Goals (3-12 months)
- **Strategy**: 60% Ultra Short Bond ETF + 40% Money Market Fund
- **Expected Yield**: 5.0-5.4%
- **Best Funds**: iShares Treasury ETF + Vanguard MM Fund

### 🌱 Medium-Term Growth (1-3 years)
- **Strategy**: 30% MM Funds + 30% Bonds + 40% Stocks
- **Expected Yield**: 5.5-7.0%
- **Diversification**: Balanced risk/reward

### 📈 Long-Term Growth (3+ years)
- **Strategy**: 10-15% MM Funds + 30-35% Bonds + 50-60% Stocks
- **Expected Yield**: 7.0-10.0%
- **Focus**: Growth with stability

---

## 💾 Technology & Storage

### Data Format
All data is stored locally in JSON format:
```json
{
  "investments": [...],
  "budget": [...],
  "settings": {
    "darkMode": false,
    "currency": "USD"
  },
  "exportDate": "2024-04-05T..."
}
```

### Browser Support
- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

---

## ❓ FAQ

**Q: Is my data safe?**
A: Yes! All data is stored locally on your device. No information is sent to any server.

**Q: Can I access my data from multiple devices?**
A: Yes, use Export to download your data and Import it on another device.

**Q: How often does weekly screening happen?**
A: Automatically once per day/week. Results are stored for your review.

**Q: What MM funds does the app recommend?**
A: The app researches and recommends top performers: Vanguard, Fidelity, SPDR, and iShares based on current yields and expense ratios.

**Q: Can I change currencies?**
A: Yes, go to Settings and select your preferred currency (USD, EUR, GBP, CAD).

---

## 🔧 Technical Details

### Features Implemented
- ✅ Real-time calculations and updates
- ✅ Local data persistence with localStorage
- ✅ Responsive CSS Grid layout
- ✅ Weekly automated investment screening
- ✅ MM fund performance research
- ✅ Dark mode support
- ✅ Multi-currency display
- ✅ Data export/import functionality
- ✅ Asset allocation visualization

### Files
- `index.html` - Main application structure
- `styles.css` - Responsive styling with dark mode
- `app.js` - Application logic and features

---

## 🎓 Investment Education

### Money Market Funds Explained
Money Market Funds are low-risk investments in short-term debt instruments like:
- Government securities
- Treasury bills
- Commercial paper
- Certificates of deposit

**Advantages:**
- Low risk (FDIC insured)
- High liquidity
- Better yields than savings accounts
- Stable returns

**Current Market Context:**
- Interest rates in favorable 5.0-5.3% range
- Low expense ratios (0.05-0.42%)
- Perfect for emergency funds
- Excellent cash reserve strategy

---

## 📞 Support & Feedback

For issues, feature requests, or feedback:
1. Check the settings for data management options
2. Export your data regularly as backup
3. Clear cache if experiencing issues
4. Try importing data to another device to verify exports

---

## 📄 License
MIT License - Free to use and modify

---

## 🌟 Version
**Finance Manager Pro v1.0**

Built with care for smart financial management and intelligent investment guidance.

---

**Start managing your finances smarter today! 🚀**
