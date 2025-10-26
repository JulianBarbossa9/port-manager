# 📊 Stoock - Portfolio Manager

A modern, interactive portfolio management application built with React and TypeScript that helps you balance your investment portfolio according to target allocations.

## 🎯 Features

- **Portfolio Management**: Add and track multiple stocks with current prices and quantities
- **Target Allocation**: Set desired percentage distributions for each stock (e.g., 40% META, 60% AAPL)
- **Smart Rebalancing**: Automatically calculates which stocks to buy or sell to achieve your target allocation
- **Beautiful UI**: Modern, responsive design with dark/light mode support
- **Type Safety**: Built with TypeScript for robust, maintainable code
- **Real-time Calculations**: Instant feedback on portfolio value and allocation percentages

## 🏗️ Architecture & Design

### Core Classes

#### Stock Class (`src/models/Stock.ts`)

Represents an individual stock position with the following responsibilities:

- **Data Encapsulation**: Stores stock symbol, current price, and quantity
- **Value Calculation**: Computes total position value (price × quantity)
- **Price Updates**: Simulates receiving market data updates
- **Validation**: Ensures prices and quantities are non-negative

```typescript
const stock = new Stock('AAPL', 175.50, 10);
console.log(stock.getCurrentPrice()); // 175.50
console.log(stock.getTotalValue());   // 1755.00
```

#### Portfolio Class (`src/models/Portfolio.ts`)

The main business logic class that manages a collection of stocks and their allocations:

- **Stock Management**: Add, remove, and retrieve stocks
- **Allocation Configuration**: Define target percentages for each stock
- **Portfolio Analytics**: Calculate total value and current allocations
- **Rebalancing Algorithm**: Determine buy/sell actions to match target allocations

**Key Methods:**

1. `setAllocations(allocations)`: Sets target allocations and validates they sum to 100%
2. `getTotalValue()`: Calculates the total portfolio value
3. `getCurrentAllocations()`: Computes current percentage of each stock
4. `rebalance()`: The core algorithm that determines trading actions

### Rebalancing Algorithm Explained

The rebalancing algorithm follows these steps:

```
1. Calculate total portfolio value from all holdings
   Example: $10,000 total

2. For each stock with a target allocation:
   
   a. Calculate target dollar value
      Example: 40% of $10,000 = $4,000 for META
   
   b. Calculate target number of shares
      Example: $4,000 / $300 per share = 13.33 shares
      Rounded: 13 shares
   
   c. Compare with current holdings
      Current: 5 shares
      Target: 13 shares
      Difference: +8 shares → BUY
   
   d. Determine action:
      - Difference > 0.5: BUY
      - Difference < -0.5: SELL
      - Otherwise: HOLD (already balanced)

3. Return array of actions with details:
   - Which stock
   - Action type (BUY/SELL/HOLD)
   - Quantity to trade
   - Current vs target percentages
   - Current vs target values
```

**Example Scenario:**

```
Portfolio Value: $10,000
Target Allocation: 40% META, 60% AAPL

Current Holdings:
- META: 5 shares @ $300 = $1,500 (15%)
- AAPL: 20 shares @ $425 = $8,500 (85%)

Rebalancing Actions:
- META: BUY 8 shares (to reach 13 shares = $3,900 ≈ 40%)
- AAPL: SELL 6 shares (to reach 14 shares = $5,950 ≈ 60%)
```

### React Architecture

The application follows React best practices with a clean component hierarchy:

```
App (Root)
└── PortfolioManager (Container)
    ├── StockInput (Add/Update stocks)
    ├── AllocationInput (Set target allocations)
    ├── PortfolioSummary (Display current holdings)
    └── RebalanceView (Show trading recommendations)
```

**Design Patterns Used:**

1. **Custom Hooks** (`usePortfolio`): Encapsulates portfolio state and business logic
2. **Container/Presenter Pattern**: Separates data management from UI presentation
3. **Controlled Components**: All form inputs are fully controlled by React state
4. **Props Drilling Avoidance**: Clean prop interfaces between components

### TypeScript Benefits

The application leverages TypeScript for:

- **Type Safety**: Catch errors at compile time
- **Better IDE Support**: Autocomplete and inline documentation
- **Self-Documenting Code**: Types serve as documentation
- **Refactoring Confidence**: Type checking ensures consistency during changes

Example interfaces:

```typescript
interface StockAllocation {
  symbol: string;
  targetPercentage: number; // 0-100
}

interface RebalanceAction {
  symbol: string;
  action: 'BUY' | 'SELL' | 'HOLD';
  quantity: number;
  currentPercentage: number;
  targetPercentage: number;
  // ... more fields
}
```

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm
- Modern web browser

### Installation

1. **Clone or download this repository**

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:5173` (or the URL shown in your terminal)

### Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## 📖 How to Use

### 1. Add Stocks

1. Go to the **Stocks** tab
2. Enter a stock symbol (e.g., AAPL, META, GOOGL)
3. Enter the current price per share
4. Enter the quantity of shares you own
5. Click "Add Stock"

The portfolio summary will automatically update showing your total portfolio value and current allocations.

### 2. Set Target Allocations

1. Go to the **Target Allocation** tab
2. For each stock, enter your desired percentage (must total 100%)
3. Click "Save Allocations"

The system validates that your allocations sum to exactly 100%.

### 3. View Rebalancing Recommendations

1. Go to the **Rebalance** tab
2. Review the recommendations organized by action type:
   - 🟢 **Buy**: Stocks you need to buy more of
   - 🔴 **Sell**: Stocks you need to sell
   - ⚪️ **Hold**: Stocks that are already balanced

Each recommendation shows:
- Number of shares to trade
- Current vs target quantities
- Current vs target percentages
- Dollar value changes

## 🧪 Example Usage

Here's a complete example:

**Step 1: Add stocks**
```
META: $300/share, 10 shares = $3,000
AAPL: $175/share, 30 shares = $5,250
GOOGL: $140/share, 15 shares = $2,100
Total: $10,350
```

**Step 2: Set allocations**
```
META: 40%
AAPL: 35%
GOOGL: 25%
```

**Step 3: Review rebalancing**
```
META: BUY 4 shares (29% → 40%)
AAPL: SELL 10 shares (51% → 35%)
GOOGL: SELL 2 shares (20% → 25%)
```

## 🎨 UI/UX Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Dark/Light Mode**: Automatically adapts to system preferences
- **Color-Coded Actions**: Visual distinction between buy, sell, and hold
- **Real-time Validation**: Immediate feedback on input errors
- **Smooth Animations**: Polished user experience with CSS transitions
- **Accessible**: Proper semantic HTML and ARIA labels

## 🛠️ Technology Stack

- **React 18**: Modern React with hooks
- **TypeScript 5**: Type-safe JavaScript
- **Vite**: Fast build tool and dev server
- **CSS3**: Modern styling with custom properties
- **ESLint**: Code quality and consistency

## 📚 Code Quality & Best Practices

This project follows industry best practices:

### Code Organization
- **Separation of Concerns**: Business logic separated from UI
- **Single Responsibility**: Each class/component has one clear purpose
- **DRY Principle**: Reusable components and utilities

### React Best Practices
- **Hooks over Classes**: Modern functional components
- **Custom Hooks**: Reusable stateful logic
- **Controlled Components**: Predictable form handling
- **Key Props**: Proper list rendering
- **TypeScript**: Full type coverage

### Documentation
- **JSDoc Comments**: Every class and method documented
- **Inline Explanations**: Complex logic explained with comments
- **README**: Comprehensive project documentation
- **Type Definitions**: Self-documenting interfaces

### Performance
- **Memoization**: `useCallback` for stable function references
- **Efficient Re-renders**: State updates trigger only necessary renders
- **CSS Variables**: Efficient theming without JavaScript

## 🔍 Testing Strategy

While this project doesn't include tests yet, here's the recommended testing approach:

### Unit Tests
- Stock class methods (getCurrentPrice, getTotalValue)
- Portfolio class methods (rebalance algorithm)
- Utility functions

### Integration Tests
- usePortfolio hook with Portfolio class
- Form submissions and state updates

### End-to-End Tests
- Complete user workflows
- Add stocks → Set allocations → View rebalancing

## 🚧 Future Enhancements

Potential improvements for this project:

1. **Data Persistence**
   - Save portfolio to localStorage
   - Export/import portfolio data
   - Integration with real market data APIs

2. **Advanced Features**
   - Historical performance tracking
   - Multiple portfolios
   - Tax-loss harvesting suggestions
   - Transaction history

3. **Visualization**
   - Pie charts for allocations
   - Performance graphs over time
   - Rebalancing history

4. **User Experience**
   - Undo/redo functionality
   - Keyboard shortcuts
   - Tutorial/onboarding flow

## 💡 Learning Objectives

This project demonstrates:

1. **Object-Oriented Programming**: Classes with encapsulation and methods
2. **Algorithm Design**: Rebalancing calculation with clear logic
3. **React Patterns**: Hooks, component composition, state management
4. **TypeScript**: Interfaces, types, generics, and type safety
5. **Modern Web Development**: Vite, ES modules, CSS custom properties
6. **Documentation**: Clear comments explaining the "why" not just the "what"

## 👨‍💻 Development Notes

### Why These Choices?

**TypeScript over JavaScript**: Catches errors early and provides better developer experience

**Vite over Create React App**: Faster development server and build times

**Classes for Models**: Object-oriented approach for clear data structures and business logic

**Functional Components**: Modern React pattern with better composition

**CSS over CSS-in-JS**: Better performance and simpler debugging

**Custom Hook**: Separates business logic from UI for better testability

### Thought Process

The rebalancing algorithm prioritizes:
1. **Accuracy**: Precise calculations based on current prices
2. **Simplicity**: Easy to understand and verify
3. **Practical**: Rounds to whole shares (can't buy fractional shares)
4. **Threshold**: Ignores tiny differences (< 0.5 shares) to avoid over-trading

## 📝 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Suggestions and improvements are welcome! This project was created as a learning exercise and portfolio piece.

---

**Created as a portfolio management solution following React and TypeScript best practices.**

