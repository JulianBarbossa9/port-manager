/**
 * Represents a stock in the portfolio with its current price and quantity
 * 
 * This class encapsulates stock data and provides methods to:
 * - Get the current market price
 * - Calculate total value of owned shares
 * - Update stock information
 */
export class Stock {
  /**
   * Stock ticker symbol (e.g., "AAPL", "META")
   */
  private symbol: string;

  /**
   * Current market price per share
   */
  private currentPrice: number;

  /**
   * Number of shares owned
   */
  private quantity: number;

  /**
   * Creates a new Stock instance
   * @param symbol - Stock ticker symbol
   * @param currentPrice - Current market price per share
   * @param quantity - Number of shares owned (defaults to 0)
   */
  constructor(symbol: string, currentPrice: number, quantity: number = 0) {
    this.symbol = symbol;
    this.currentPrice = currentPrice;
    this.quantity = quantity;
  }

  /**
   * Gets the stock ticker symbol
   * @returns The stock symbol
   */
  getSymbol(): string {
    return this.symbol;
  }

  /**
   * Gets the current market price of the stock
   * This method simulates receiving the last available price from a market data feed
   * @returns The current price per share
   */
  getCurrentPrice(): number {
    return this.currentPrice;
  }

  /**
   * Updates the current price of the stock
   * In a real application, this would be called when new market data arrives
   * @param price - The new current price
   */
  setCurrentPrice(price: number): void {
    if (price < 0) {
      throw new Error('Price cannot be negative');
    }
    this.currentPrice = price;
  }

  /**
   * Gets the quantity of shares owned
   * @returns Number of shares
   */
  getQuantity(): number {
    return this.quantity;
  }

  /**
   * Sets the quantity of shares owned
   * @param quantity - New quantity of shares
   */
  setQuantity(quantity: number): void {
    if (quantity < 0) {
      throw new Error('Quantity cannot be negative');
    }
    this.quantity = quantity;
  }

  /**
   * Calculates the total market value of this stock position
   * @returns Total value (price * quantity)
   */
  getTotalValue(): number {
    return this.currentPrice * this.quantity;
  }

  /**
   * Returns a plain object representation of the stock
   * Useful for serialization and debugging
   */
  toJSON() {
    return {
      symbol: this.symbol,
      currentPrice: this.currentPrice,
      quantity: this.quantity,
      totalValue: this.getTotalValue(),
    };
  }
}

