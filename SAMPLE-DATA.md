# SAMPLE DATA FILES

## Performance Data (Copy to Google Sheets Tab 1)

```csv
Date,Stock,Cart,Cart Value,Lead,Order,Order Value
01-Jun,2500,120,350000,65,25,280000
02-Jun,2450,125,360000,68,28,295000
03-Jun,2600,118,340000,62,24,270000
04-Jun,2750,135,380000,72,32,320000
05-Jun,2800,142,410000,78,35,340000
06-Jun,2900,155,450000,85,40,380000
07-Jun,3000,168,480000,92,45,420000
08-Jun,2950,160,465000,88,42,410000
09-Jun,2850,148,430000,82,38,395000
10-Jun,3100,172,500000,95,50,450000
11-Jun,3200,185,540000,102,55,480000
12-Jun,3150,178,515000,98,52,465000
13-Jun,3300,192,560000,108,60,510000
14-Jun,3400,205,600000,115,65,540000
15-Jun,3500,218,640000,125,72,580000
16-Jun,3450,210,620000,120,68,560000
17-Jun,3600,228,670000,135,78,600000
18-Jun,3700,242,710000,145,85,630000
19-Jun,3800,255,750000,155,92,670000
20-Jun,3900,268,790000,165,100,710000
21-Jun,4000,282,830000,175,108,750000
22-Jun,3950,275,810000,170,105,735000
23-Jun,4100,295,870000,185,115,785000
24-Jun,4200,310,910000,195,125,820000
25-Jun,4300,328,960000,210,135,860000
26-Jun,4250,320,940000,205,132,850000
27-Jun,4400,340,1000000,225,145,890000
28-Jun,4500,355,1040000,240,155,920000
29-Jun,4600,368,1080000,255,165,950000
30-Jun,4700,382,1120000,270,175,990000
```

## Pricing Data (Copy to Google Sheets Tab 2)

```csv
Brand,Pattern,Size,TyreMarket,C2P,NBP,RCP,MRP,Amazon,Flipkart,TyresNMore
MRF,ZLX,165/80R14,4200,3800,4000,4350,4800,4350,4380,4290
MRF,ZCAL,175/65R15,5200,4700,4950,5400,5900,5350,5400,5280
MRF,ZLX,185/60R15,5800,5200,5500,6000,6500,5950,6000,5850
CEAT,RangerPlus,165/80R14,3900,3500,3700,4000,4500,3950,4000,3850
CEAT,Sportivo,175/65R15,4800,4300,4550,4950,5400,4900,4950,4700
Apollo,AT,165/80R14,3600,3200,3400,3700,4200,3700,3750,3550
Apollo,Apterra,175/65R15,4500,4000,4250,4600,5100,4600,4650,4400
Bridgestone,Turanza,165/80R14,4900,4400,4650,5050,5500,5000,5050,4850
Bridgestone,Ecopia,175/65R15,5600,5100,5350,5800,6300,5700,5750,5550
Yokohama,Avid,165/80R14,4100,3600,3850,4200,4700,4200,4250,4050
Yokohama,BluEarth,175/65R15,5100,4600,4850,5250,5700,5200,5250,5050
Michelin,Pilot,165/80R14,5200,4700,4950,5400,5900,5400,5450,5300
Michelin,Defender,175/65R15,5900,5400,5650,6100,6600,6000,6050,5950
Continental,ComfortContact,165/80R14,4700,4200,4450,4850,5300,4800,4850,4650
Continental,TrueContact,175/65R15,5400,4900,5150,5600,6100,5500,5550,5400
JK,Vectra,165/80R14,3400,3000,3200,3500,4000,3450,3500,3300
JK,Ultramile,175/65R15,4200,3700,3950,4300,4800,4300,4350,4150
Goodyear,Assurance,165/80R14,4400,3900,4150,4500,4950,4500,4550,4350
Goodyear,EfficientGrip,175/65R15,5300,4800,5050,5450,5950,5400,5450,5300
TVS,TSM,165/80R14,3200,2800,3000,3300,3800,3250,3300,3100
TVS,EnduroSafe,175/65R15,4000,3500,3750,4100,4600,4100,4150,3950
Falken,ZiEx,165/80R14,3700,3300,3500,3800,4300,3750,3800,3600
Falken,Ziex,175/65R15,4600,4100,4350,4750,5200,4700,4750,4550
Cooper,Zeon,165/80R14,3900,3400,3650,4000,4500,3950,4000,3850
Cooper,CS5,175/65R15,4900,4400,4650,5050,5500,5000,5050,4900
Pirelli,Cinturato,165/80R14,4600,4100,4350,4750,5200,4700,4750,4550
Pirelli,SottoZero,175/65R15,5800,5300,5550,6000,6500,5950,6000,5850
Kumho,Solus,165/80R14,3500,3100,3300,3600,4100,3550,3600,3400
Kumho,Ecsta,175/65R15,4400,3900,4150,4500,4950,4500,4550,4350
Dunlop,Enasave,165/80R14,4000,3500,3750,4100,4600,4100,4150,3950
Dunlop,LeMans,175/65R15,5000,4500,4750,5150,5600,5100,5150,5000
```

## How to Use These Files

### Option 1: Copy-Paste into Google Sheets
1. Create a new Google Sheet
2. Create two tabs: "Performance" and "Pricing"
3. Copy the CSV data above
4. Paste into each tab
5. Share publicly and get the links

### Option 2: Import CSV
1. In Google Sheets: File → Import → Upload
2. Select this CSV file
3. Choose "Insert new sheet"
4. Done!

### Option 3: Manually Create
1. Create headers in first row
2. Add sample data below
3. Ensure column names match exactly
4. Share and connect to dashboard

---

## Column Descriptions

### Performance Data
| Column | Meaning | Example |
|--------|---------|---------|
| Date | Daily date | 01-Jun |
| Stock | Total inventory | 2500 |
| Cart | Items added to cart | 120 |
| Cart Value | Total value of carts | 350000 |
| Lead | Customer inquiries | 65 |
| Order | Completed purchases | 25 |
| Order Value | Total order revenue | 280000 |

### Pricing Data
| Column | Meaning | Example |
|--------|---------|---------|
| Brand | Tyre manufacturer | MRF, CEAT, Apollo |
| Pattern | Tyre model name | ZLX, Sportivo, AT |
| Size | Tyre size | 165/80R14, 175/65R15 |
| TyreMarket | Your price | 4200 |
| C2P | Cost price (optional) | 3800 |
| NBP | Network base price (optional) | 4000 |
| RCP | Recommended cost price (optional) | 4350 |
| MRP | Maximum retail price | 4800 |
| Amazon | Amazon competitor price | 4350 |
| Flipkart | Flipkart competitor price | 4380 |
| TyresNMore | TyresNMore competitor price | 4290 |

---

## Data Entry Tips

### Dates
- **Format**: DD-MMM (e.g., 01-Jun, 15-Jul)
- Keep consistent across all entries
- No spaces or special characters

### Numbers
- Currency WITHOUT symbols (e.g., 4200, not ₹4200)
- No commas (e.g., 350000, not 350,000)
- Whole numbers only (no decimals for consistency)

### Text
- Brand and Pattern names: No special characters
- Keep case consistent (use Title Case)
- No leading/trailing spaces

### Missing Data
- Leave empty if not available
- Don't use 0 for missing prices
- Dashboard handles empty cells gracefully

---

## Update Schedule

**Recommended:**
- **Performance data**: Daily (add new row each day)
- **Pricing data**: Weekly (update competitor prices)
- **Brands/Patterns**: As needed (add new products)

**Example Update Process:**
1. Open Google Sheet
2. Add new row at bottom
3. Enter today's data
4. Dashboard auto-refreshes in 5 minutes

---

## Testing the Dashboard

1. **Copy sample data above**
2. **Create Google Sheets with the data**
3. **Get the sheet URLs** (with `/export?format=csv`)
4. **Connect dashboard** (paste URLs)
5. **Watch the magic!** 📊

All charts, KPIs, and metrics will populate automatically.

---

## Verify Data Quality

Before connecting, ensure:
- ✅ All dates are consistent format
- ✅ All numbers have no currency symbols
- ✅ No extra spaces or special characters
- ✅ Column names match exactly
- ✅ At least 7 days of data for trends
- ✅ All competitor prices available

---

## Sample Queries

Use these to verify data:
```
SELECT COUNT(*) FROM Performance;  // Should return 30+
SELECT AVG(Order) FROM Performance;  // Average daily orders
SELECT Brand, COUNT(*) FROM Pricing GROUP BY Brand;  // Products per brand
SELECT MAX(Cart) FROM Performance;  // Highest cart count
SELECT MIN(Order Value) FROM Performance;  // Lowest order value
```

---

Good luck! 🚀 Your dashboard is ready to shine!
