# 🚀 Quick Start Guide

Get your Portfolio Manager running in less than 2 minutes!

## Installation

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Then open your browser to the URL shown (typically `http://localhost:5173`)

## First Steps

The app comes pre-loaded with sample data so you can see how it works immediately!

### 1. View Current Portfolio
Click on the **Stocks** tab to see:
- Your current holdings (META, AAPL, GOOGL)
- Total portfolio value
- Current allocation percentages

### 2. Adjust Target Allocation
Click on the **Target Allocation** tab to:
- See the current target allocations (40% META, 35% AAPL, 25% GOOGL)
- Modify the percentages (must total 100%)
- Save your changes

### 3. Get Rebalancing Advice
Click on the **Rebalance** tab to see:
- Which stocks to BUY 🟢
- Which stocks to SELL 🔴
- Which stocks to HOLD ⚪️
- Exactly how many shares to trade

## Try It Yourself

### Add a New Stock
1. Go to **Stocks** tab
2. Enter:
   - Symbol: `TSLA`
   - Current Price: `250`
   - Quantity: `20`
3. Click "Add Stock"

### Update Allocations
1. Go to **Target Allocation** tab
2. Adjust percentages:
   - META: `30%`
   - AAPL: `30%`
   - GOOGL: `20%`
   - TSLA: `20%`
3. Click "Save Allocations"

### See New Recommendations
1. Go to **Rebalance** tab
2. View updated buy/sell recommendations

## Understanding the Results

### Buy Recommendation 🟢
```
GOOGL
BUY 5 shares

Current: 15 shares (20%)
Target: 20 shares (25%)
Value Change: +$700
```

This means:
- You currently own 15 shares (20% of portfolio)
- You should own 20 shares (25% of portfolio)
- You need to BUY 5 more shares
- This will increase GOOGL's value by $700

### Sell Recommendation 🔴
```
AAPL
SELL 10 shares

Current: 30 shares (51%)
Target: 20 shares (35%)
Value Change: -$1,750
```

This means:
- You currently own 30 shares (51% of portfolio)
- You should own 20 shares (35% of portfolio)
- You need to SELL 10 shares
- This will decrease AAPL's value by $1,750

### Hold Recommendation ⚪️
```
META
HOLD - Already balanced

Position: 13 shares (40%)
```

This means:
- Your current holdings already match your target
- No action needed

## Tips

💡 **Real-time Updates**: All calculations update instantly as you make changes

💡 **Validation**: The app prevents invalid inputs (negative numbers, allocations not summing to 100%)

💡 **Mobile Friendly**: Works great on phones and tablets

💡 **Dark/Light Mode**: Automatically matches your system preferences

## Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory, ready to deploy!

## Need Help?

Check out the full [README.md](README.md) for:
- Detailed architecture explanation
- Rebalancing algorithm breakdown
- Best practices used
- Future enhancement ideas

---

**Happy investing! 📈**

