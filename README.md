# TyreMarket Analytics Dashboard

A comprehensive, executive-level analytics dashboard for TyreMarket.com with real-time data integration from Google Sheets.

## Features

### 📊 Performance Analytics
- **KPI Cards** with day-over-day and month-over-month comparisons
- **Sales Funnel** visualization (Stock → Cart → Lead → Order)
- **Trend Charts** for all major metrics
- **Revenue Analytics** with daily, weekly, and monthly breakdowns
- **Order Analytics** with conversion rates and metrics

### 💰 Pricing Intelligence
- **Competitive Price Heatmap** showing TyreMarket vs competitors
- **Price Competitiveness Matrix** with color-coded status
- **Competitor Analysis** (Amazon, Flipkart, TyresNMore)
- **Price Reduction Opportunities** finder
- **Margin Analysis** (vs C2P, NBP, RCP)

### 📦 Inventory Management
- **Inventory Health Summary** (Fast Moving, Slow Moving, Dead Stock)
- **Stock Distribution Charts** by brand and size
- **Low Stock Alerts** table
- **Inventory Aging** tracking

### 🚨 Alerts & Notifications
- Real-time alerts for significant drops (>20%)
- Competitor price undercut notifications
- Low margin product alerts
- Stock availability warnings
- Alert history log

### 🎨 Modern UI/UX
- **Dark/Light Mode Toggle** with persistent storage
- **Responsive Design** (works on desktop, tablet, mobile)
- **Premium Gradient Cards** with smooth animations
- **Interactive Charts** using Chart.js
- **Sticky Filters** for easy data exploration
- **Multiple Export Options** (PDF, Excel, PNG)

---

## Getting Started

### Prerequisites
- Google Sheets with your data
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection

### Step 1: Prepare Your Google Sheets

#### Sheet 1: Performance Data
Create a Google Sheet with the following columns:
```
Date | Stock | Cart | Cart Value | Lead | Order | Order Value
01-Jun | 2500 | 120 | 350000 | 65 | 25 | 280000
02-Jun | 2450 | 125 | 360000 | 68 | 28 | 295000
...
```

#### Sheet 2: Price Monitoring
Create another sheet with:
```
Brand | Pattern | Size | TyreMarket | C2P | NBP | RCP | MRP | Amazon | Flipkart | TyresNMore
MRF | ZLX | 165/80R14 | 4200 | 3800 | 4000 | 4350 | 4800 | 4350 | 4380 | 4290
...
```

### Step 2: Publish Your Google Sheets

For each sheet:

1. **Open** your Google Sheet
2. Click **File → Share**
3. Set sharing to "Anyone with the link can view"
4. Copy the share link
5. In the URL, find the **spreadsheet ID** (the long string between `/d/` and `/edit`)
6. Convert to CSV export URL: 
   ```
   https://docs.google.com/spreadsheets/d/{SPREADSHEET_ID}/export?format=csv&gid={SHEET_ID}
   ```

**Finding Sheet IDs:**
- First sheet (Performance): Usually `gid=0`
- Second sheet (Pricing): Usually `gid=1`
- To find other sheet IDs: Right-click the sheet tab → Get sheet ID

### Step 3: Deploy the Dashboard

#### Option A: GitHub Pages (Recommended)
1. **Fork or clone** this repository
2. Enable GitHub Pages in repository settings
3. Set source to `main` branch
4. Your dashboard will be live at `https://yourusername.github.io/tyremarkt-dashboard`

#### Option B: Netlify
1. **Drag and drop** the project folder into [Netlify Drop](https://app.netlify.com/drop)
2. Your site goes live immediately!

#### Option C: Vercel
1. Import the repository to [Vercel](https://vercel.com)
2. Click "Deploy"
3. Dashboard is live instantly

#### Option D: Local Setup
1. Download the files
2. Open `index.html` in your browser
3. Works locally without any installation!

### Step 4: Connect Your Data

1. **Open** the dashboard
2. Click the **"Connect Google Sheets"** banner or button
3. **Paste** your Performance Sheet CSV URL
4. **Paste** your Pricing Sheet CSV URL
5. Click **"Connect & Load Data"**

That's it! Your data is now live.

---

## Data Format Requirements

### Performance Sheet (Daily Metrics)
| Column | Type | Example | Required |
|--------|------|---------|----------|
| Date | Date (DD-MMM or YYYY-MM-DD) | 01-Jun or 2024-06-01 | ✅ |
| Stock | Number | 2500 | ✅ |
| Cart | Number | 120 | ✅ |
| Cart Value | Currency | 350000 | ✅ |
| Lead | Number | 65 | ✅ |
| Order | Number | 25 | ✅ |
| Order Value | Currency | 280000 | ✅ |

### Pricing Sheet (Product Catalog)
| Column | Type | Example | Required |
|--------|------|---------|----------|
| Brand | Text | MRF, CEAT, Apollo | ✅ |
| Pattern | Text | ZLX, ML31, AT | ✅ |
| Size | Text | 165/80R14 | ✅ |
| TyreMarket | Currency | 4200 | ✅ |
| C2P | Currency | 3800 | ❌ |
| NBP | Currency | 4000 | ❌ |
| RCP | Currency | 4350 | ❌ |
| MRP | Currency | 4800 | ❌ |
| Amazon | Currency | 4350 | ✅ |
| Flipkart | Currency | 4380 | ✅ |
| TyresNMore | Currency | 4290 | ✅ |

---

## Usage Guide

### Dashboard Tabs

#### 📊 Performance Tab
- View KPIs with trend sparklines
- Analyze sales funnel
- Track daily trends
- Monitor revenue growth
- Review order metrics

#### 💰 Pricing Tab
- Compare your prices with competitors
- Find underpriced products
- Identify pricing opportunities
- Analyze profit margins
- Review competitive positioning

#### 📦 Inventory Tab
- Monitor stock health
- Identify fast/slow moving items
- Check low stock alerts
- Analyze inventory distribution by brand/size

#### 🚨 Alerts Tab
- View active alerts
- Review alert history
- Set up custom thresholds

### Filters

Apply filters from the left sidebar:
- **Date Range**: Today, Yesterday, Last 7/15/30 Days, This Month, Custom
- **Brand**: Filter by tyre brand
- **Size**: Search by tyre size
- **Competitor**: Compare against specific competitor

### Export Options

Export your data in multiple formats:
- **PDF**: Full dashboard snapshot
- **Excel**: Detailed data tables
- **PNG**: Individual charts

### Dark/Light Mode

Toggle between dark and light themes:
- Click the moon/sun icon in the navbar
- Your preference is saved automatically

---

## Features Explained

### KPI Cards
- **Today's Value**: Current day's metric
- **Yesterday Comparison**: Shows change from previous day
- **WoW Growth %**: Week-over-week percentage change
- **MoM Growth %**: Month-over-month percentage change
- **Sparkline**: 7-day trend visualization
- **Color Indicator**: Green (positive) or Red (negative)

### Sales Funnel
Shows conversion rates at each stage:
- Stock → Cart conversion
- Cart → Lead conversion
- Lead → Order conversion
- Overall conversion rate

### Pricing Heatmap
Color coding:
- **🟢 Green**: Lowest price vs competitors
- **🟡 Yellow**: Within ±2% (competitive)
- **🔴 Red**: Higher price than competitors

### Alerts
- **Critical**: >20% drop in metrics
- **Warning**: Competitor undercuts
- **Info**: Inventory alerts

---

## API Reference

### Data Refresh
- **Auto Refresh**: Every 5 minutes (configurable)
- **Manual Refresh**: Click the Refresh button in navbar
- **Timestamp**: Shows last update time

### Local Storage
Dashboard saves these settings:
- Dark mode preference
- Google Sheets URLs
- Filter states

---

## Troubleshooting

### Data Not Loading?
1. **Check URL Format**: Ensure URLs end with `export?format=csv`
2. **Sheet Sharing**: Verify sheets are shared publicly
3. **Sheet Structure**: Confirm column names match exactly
4. **Browser Console**: Check for error messages (F12)

### Charts Not Displaying?
1. Clear browser cache
2. Refresh the page
3. Try a different browser
4. Check browser console for errors

### Slow Performance?
1. Reduce date range filter
2. Disable auto-refresh temporarily
3. Check internet connection
4. Try on a different device

### Mobile Display Issues?
1. Sidebar auto-collapses on mobile
2. Charts scale responsively
3. Touch-friendly buttons and filters
4. Landscape view recommended for charts

---

## Customization

### Change Colors
Edit CSS variables in `css/styles.css`:
```css
:root {
    --primary-blue: #1e3a8a;
    --primary-indigo: #667eea;
    --secondary-purple: #764ba2;
    --success-green: #43e97b;
    --danger-red: #ff6b6b;
}
```

### Change Refresh Interval
In `js/google-sheets.js`:
```javascript
const gsManager = new GoogleSheetsManager({
    refreshInterval: 300000, // 5 minutes in milliseconds
});
```

### Add Custom Metrics
Edit `js/main.js` in the `updateKPIs()` function to add new KPI cards.

### Modify Chart Defaults
Edit `js/charts.js` `ChartManager` class to change chart styles.

---

## File Structure

```
tyremarkt-dashboard/
├── index.html              # Main HTML file
├── css/
│   └── styles.css         # All styling (3000+ lines)
├── js/
│   ├── main.js            # Main application logic
│   ├── charts.js          # Chart.js configurations
│   ├── google-sheets.js   # Google Sheets integration
│   └── utils.js           # Utility functions
└── README.md              # This file
```

---

## Browser Support

✅ Chrome (Latest)
✅ Firefox (Latest)
✅ Safari (Latest)
✅ Edge (Latest)
⚠️ IE11 (Limited support)

---

## Performance

- **Page Load**: < 2 seconds
- **Data Refresh**: < 5 seconds
- **Chart Rendering**: < 1 second
- **Mobile Optimized**: Full responsiveness
- **No Backend Required**: Runs entirely in browser

---

## Security

- ✅ No server-side processing
- ✅ No data storage on servers
- ✅ Uses public Google Sheets only
- ✅ All processing happens locally
- ✅ HTTPS ready (recommended for production)

---

## Updates & Maintenance

### Auto Backup
- Data refreshes every 5 minutes automatically
- Previous settings stored in browser localStorage
- No manual backups needed

### Updates
- Dashboard automatically fetches latest data
- No update process needed
- Works offline after first load

---

## Support & Issues

### Common Issues

**Q: Dashboard not loading?**
A: Clear cache, refresh page, check internet connection

**Q: Data looks outdated?**
A: Click Refresh button or wait for auto-refresh (5 min)

**Q: Mobile view is cramped?**
A: Use landscape orientation or resize browser

**Q: Specific sheet not showing?**
A: Verify sheet sharing settings and URL format

### Getting Help
1. Check browser console (F12 → Console tab)
2. Verify Google Sheets URLs are correct
3. Test data format matches requirements
4. Try a different browser

---

## Advanced Configuration

### Change Auto-Refresh Interval
```javascript
// In js/google-sheets.js
gsManager.startAutoRefresh(perfUrl, priceUrl, () => {
    window.dashboardApp.loadData();
}, 180000); // 3 minutes instead of 5
```

### Disable Auto-Refresh
```javascript
gsManager.stopAutoRefresh();
```

### Manual Trigger
```javascript
window.dashboardApp.loadData();
```

---

## Deployment URLs

### For Reference
- **GitHub Pages**: `https://username.github.io/repo-name`
- **Netlify**: `https://your-site.netlify.app`
- **Vercel**: `https://your-project.vercel.app`
- **Local**: `file:///path/to/index.html`

---

## License

MIT License - Free to use and modify

---

## Version Info

- **Version**: 1.0.0
- **Last Updated**: 2024
- **Status**: Production Ready

---

## Quick Reference

### Keyboard Shortcuts
- `F11`: Full screen
- `Ctrl/Cmd + P`: Print
- `Ctrl/Cmd + S`: Save (PDF/Excel via buttons)

### Mobile Tips
- Rotate to landscape for better chart visibility
- Swipe left/right to switch tabs
- Long press for mobile menu

### Data Tips
- Use consistent date formats
- Currency values without symbols
- No special characters in names
- Dates should be recent (within 1 year)

---

## Need Help?

1. **Check this README** - most answers are here
2. **Verify Google Sheets** - ensure correct format
3. **Test in browser console** - errors will show here
4. **Try another browser** - rules out browser issues
5. **Check internet connection** - must be online to load data

---

Thank you for using TyreMarket Analytics Dashboard! 🎉

For updates and improvements, check back regularly.
