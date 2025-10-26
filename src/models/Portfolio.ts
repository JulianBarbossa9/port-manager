import { Stock } from './Stock';

/**
 * Represents the target allocation for a stock in the portfolio
 */
export interface StockAllocation {
  symbol: string;
  targetPercentage: number; // 0-100 (e.g., 40 means 40%)
}

/**
 * Represents a rebalancing action (buy or sell)
 */
export interface RebalanceAction {
  symbol: string;
  action: 'BUY' | 'SELL' | 'HOLD';
  quantity: number; // Number of shares to buy or sell
  currentQuantity: number;
  targetQuantity: number;
  currentPercentage: number;
  targetPercentage: number;
  currentValue: number;
  targetValue: number;
}

/**
 * Portfolio class that manages a collection of stocks and their allocations
 * 
 * This class provides functionality to:
 * - Track multiple stock positions
 * - Define target allocations for each stock
 * - Calculate portfolio value and current allocations
 * - Determine rebalancing actions needed to match target allocations
 * 
 * Key Concept:
 * The portfolio maintains two important concepts:
 * 1. Current holdings: The actual stocks and quantities owned
 * 2. Target allocation: The desired percentage distribution across stocks
 * 
 * The rebalance method compares these two and suggests actions to align them.
 */
export class Portfolio {
  /**
   * Map of stock symbol to Stock object
   * Represents the current holdings in the portfolio
   */
  private stocks: Map<string, Stock>;

  /**
   * Map of stock symbol to target allocation percentage
   * Represents the desired distribution of the portfolio
   */
  private allocations: Map<string, number>;

  /**
   * Creates a new Portfolio instance
   */
  constructor() {
    this.stocks = new Map();
    this.allocations = new Map();
  }

  /**
   * Adds a stock to the portfolio
   * @param stock - The Stock instance to add
   */
  addStock(stock: Stock): void {
    this.stocks.set(stock.getSymbol(), stock);
  }

  /**
   * Removes a stock from the portfolio
   * @param symbol - The stock symbol to remove
   */
  removeStock(symbol: string): void {
    this.stocks.delete(symbol);
    this.allocations.delete(symbol);
  }

  /**
   * Gets a stock by its symbol
   * @param symbol - The stock symbol
   * @returns The Stock instance or undefined if not found
   */
  getStock(symbol: string): Stock | undefined {
    return this.stocks.get(symbol);
  }

  /**
   * Gets all stocks in the portfolio
   * @returns Array of Stock instances
   */
  getAllStocks(): Stock[] {
    return Array.from(this.stocks.values());
  }

  /**
   * Sets the target allocation for a stock
   * @param symbol - Stock symbol
   * @param percentage - Target percentage (0-100)
   */
  setAllocation(symbol: string, percentage: number): void {
    if (percentage < 0 || percentage > 100) {
      throw new Error('Allocation percentage must be between 0 and 100');
    }
    this.allocations.set(symbol, percentage);
  }

  /**
   * Sets multiple allocations at once
   * Validates that total allocations equal 100%
   * @param allocations - Array of stock allocations
   */
  setAllocations(allocations: StockAllocation[]): void {
    // Validate that allocations sum to 100%
    const total = allocations.reduce((sum, alloc) => sum + alloc.targetPercentage, 0);
    if (Math.abs(total - 100) > 0.01) {
      throw new Error(`Total allocation must equal 100%, got ${total}%`);
    }

    // Clear existing allocations and set new ones
    this.allocations.clear();
    allocations.forEach(alloc => {
      this.setAllocation(alloc.symbol, alloc.targetPercentage);
    });
  }

  /**
   * Gets the target allocation for a stock
   * @param symbol - Stock symbol
   * @returns Target percentage or 0 if not set
   */
  getAllocation(symbol: string): number {
    return this.allocations.get(symbol) || 0;
  }

  /**
   * Gets all target allocations
   * @returns Array of StockAllocation objects
   */
  getAllAllocations(): StockAllocation[] {
    return Array.from(this.allocations.entries()).map(([symbol, targetPercentage]) => ({
      symbol,
      targetPercentage,
    }));
  }

  /**
   * Calculates the total market value of the portfolio
   * @returns Sum of all stock positions
   */
  getTotalValue(): number {
    return Array.from(this.stocks.values())
      .reduce((total, stock) => total + stock.getTotalValue(), 0);
  }

  /**
   * Calculates the current percentage allocation of each stock
   * @returns Map of symbol to current percentage
   */
  getCurrentAllocations(): Map<string, number> {
    const totalValue = this.getTotalValue();
    const currentAllocations = new Map<string, number>();

    if (totalValue === 0) {
      return currentAllocations;
    }

    this.stocks.forEach((stock, symbol) => {
      const percentage = (stock.getTotalValue() / totalValue) * 100;
      currentAllocations.set(symbol, percentage);
    });

    return currentAllocations;
  }

  /**
   * Performs portfolio rebalancing analysis
   * 
   * ALGORITHM EXPLANATION:
   * 
   * 1. Calculate total portfolio value from all current holdings
   * 2. For each stock with a target allocation:
   *    a. Calculate target value = (target percentage / 100) * total portfolio value
   *    b. Calculate current value = current shares * current price
   *    c. Calculate target shares = target value / current price
   *    d. Determine action needed:
   *       - If target shares > current shares: BUY the difference
   *       - If target shares < current shares: SELL the difference
   *       - If approximately equal (within 0.5 shares): HOLD
   * 
   * EXAMPLE:
   * Portfolio with $10,000 total value
   * Target: 40% META, 60% AAPL
   * 
   * Current holdings:
   * - META: 5 shares @ $300 = $1,500 (15% of portfolio)
   * - AAPL: 20 shares @ $425 = $8,500 (85% of portfolio)
   * 
   * Target holdings:
   * - META: $4,000 worth (40%) = 13.33 shares -> BUY 8 shares
   * - AAPL: $6,000 worth (60%) = 14.12 shares -> SELL 6 shares
   * 
   * @returns Array of RebalanceAction objects describing what to buy/sell
   */
  rebalance(): RebalanceAction[] {
    const actions: RebalanceAction[] = [];
    const totalValue = this.getTotalValue();
    const currentAllocations = this.getCurrentAllocations();

    // If portfolio is empty, we can't rebalance
    if (totalValue === 0) {
      throw new Error('Cannot rebalance an empty portfolio');
    }

    // For each stock with a target allocation
    this.allocations.forEach((targetPercentage, symbol) => {
      const stock = this.stocks.get(symbol);
      
      if (!stock) {
        // Stock has allocation but doesn't exist in portfolio
        // In a real app, we'd need to handle this (e.g., initial purchase)
        console.warn(`Stock ${symbol} has allocation but is not in portfolio`);
        return;
      }

      const currentPrice = stock.getCurrentPrice();
      const currentQuantity = stock.getQuantity();
      const currentValue = stock.getTotalValue();
      const currentPercentage = currentAllocations.get(symbol) || 0;

      // Calculate target values based on desired allocation
      const targetValue = (targetPercentage / 100) * totalValue;
      const targetQuantity = Math.round(targetValue / currentPrice);

      // Calculate the difference
      const quantityDifference = targetQuantity - currentQuantity;

      // Determine action (with a small threshold to avoid tiny trades)
      let action: 'BUY' | 'SELL' | 'HOLD' = 'HOLD';
      let adjustedQuantity = 0;

      if (quantityDifference > 0.5) {
        action = 'BUY';
        adjustedQuantity = Math.ceil(quantityDifference);
      } else if (quantityDifference < -0.5) {
        action = 'SELL';
        adjustedQuantity = Math.ceil(Math.abs(quantityDifference));
      }

      actions.push({
        symbol,
        action,
        quantity: adjustedQuantity,
        currentQuantity,
        targetQuantity,
        currentPercentage,
        targetPercentage,
        currentValue,
        targetValue,
      });
    });

    return actions;
  }

  /**
   * Returns a summary of the portfolio for display/debugging
   */
  getSummary() {
    const totalValue = this.getTotalValue();
    const currentAllocations = this.getCurrentAllocations();

    return {
      totalValue,
      stocks: Array.from(this.stocks.values()).map(stock => ({
        symbol: stock.getSymbol(),
        quantity: stock.getQuantity(),
        price: stock.getCurrentPrice(),
        value: stock.getTotalValue(),
        currentAllocation: currentAllocations.get(stock.getSymbol()) || 0,
        targetAllocation: this.getAllocation(stock.getSymbol()),
      })),
    };
  }
}

