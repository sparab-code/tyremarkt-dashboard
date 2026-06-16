# TyreMarket Dashboard - Quick Start (5 Minutes)

## What You Need
- Google Sheets with your data
- A web browser
- Internet connection

## 3 Easy Steps

### Step 1: Prepare Your Data (2 min)

Create **two Google Sheets tabs** with this structure:

**Tab 1: Performance Data**
```
Date | Stock | Cart | Cart Value | Lead | Order | Order Value
01-Jun | 2500 | 120 | 350000 | 65 | 25 | 280000
02-Jun | 2450 | 125 | 360000 | 68 | 28 | 295000
```

**Tab 2: Pricing Data**
```
Brand | Pattern | Size | TyreMarket | Amazon | Flipkart | TyresNMore
MRF | ZLX | 165/80R14 | 4200 | 4350 | 4380 | 4290
```

### Step 2: Get Your Sheet URLs (2 min)

For each Google Sheet:
1. Click **Share** button
2. Set to "Anyone with the link can view"
3. Copy the link
4. Add `/export?format=csv` at the end (or `/export?format=csv&gid=1` for second sheet)

**Result should look like:**
```
https://docs.google.com/spreadsheets/d/1a2b3c4d5e6f7g8h9i0j/export?format=csv
```

### Step 3: Connect & Launch (1 min)

1. Open `index.html` in your browser
2. Click "Connect Google Sheets" button
3. Paste your two URLs
4. Click "Connect & Load Data"

**Done! 🎉**

---

## What You'll See

✅ **Performance Dashboard**
- Sales metrics (stock, carts, leads, orders)
- Daily trends and conversions
- Revenue analysis

✅ **Pricing Intelligence**
- Competitor price comparison
- Pricing opportunities
- Margin analysis

✅ **Inventory Management**
- Stock health overview
- Low stock alerts

✅ **Alerts & Notifications**
- Real-time performance alerts
- Price competitiveness warnings

---

## Pro Tips

### 1. Use Consistent Dates
```
✅ CORRECT: 01-Jun or 2024-06-01
❌ WRONG: June 1st or 1/6/2024
```

### 2. Currency Without Symbols
```
✅ CORRECT: 350000
❌ WRONG: ₹350000 or 350,000
```

### 3. Regular Updates
- Add new data rows daily
- Dashboard auto-refreshes every 5 minutes
- Click "Refresh" for instant update

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Data not loading | Verify sheets are shared publicly |
| URLs not working | Check they end with `/export?format=csv` |
| Charts empty | Ensure date format matches DD-MMM pattern |
| Slow performance | Reduce date range or disable auto-refresh |

---

## Features at a Glance

| Feature | Use Case |
|---------|----------|
| KPI Cards | Track key metrics with trends |
| Sales Funnel | Monitor conversion rates |
| Pricing Heatmap | Compare vs competitors |
| Inventory Health | Manage stock levels |
| Alerts | Get notified of issues |
| Dark Mode | Easy on the eyes |
| Export PDF/Excel | Share with leadership |

---

## Next Steps

1. ✅ Set up your data
2. ✅ Get your sheet URLs
3. ✅ Connect the dashboard
4. 📊 Analyze your data
5. 📈 Make better decisions
6. 💾 Share reports with team

---

## Keep It Updated

**Best Practice:**
- Add daily data to Performance sheet
- Update prices weekly on Pricing sheet
- Dashboard stays current automatically

---

## Need Help?

See the detailed **README.md** for:
- Advanced features
- Customization options
- Deployment guides
- Full troubleshooting
- API reference

---

**Questions?** Check the console (F12) for any error messages!

**Ready?** Open `index.html` now and connect your sheets! 🚀
