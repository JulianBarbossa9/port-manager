import { useState, useCallback } from 'react';
import { Portfolio } from '../models/Portfolio';
import { Stock } from '../models/Stock';

/**
 * Custom React hook for managing portfolio state
 * 
 * This hook encapsulates all portfolio logic and provides a clean API
 * for components to interact with the portfolio.
 * 
 * Benefits of using a custom hook:
 * - Separates business logic from UI components
 * - Makes the portfolio state reusable across components
 * - Simplifies testing
 * - Follows React best practices
 */
export const usePortfolio = () => {
  const [portfolio] = useState(() => new Portfolio());
  const [refresh, setRefresh] = useState(0);

  /**
   * Forces a re-render of components using this hook
   * Called after any mutation to the portfolio
   */
  const triggerRefresh = useCallback(() => {
    setRefresh(prev => prev + 1);
  }, []);

  /**
   * Adds or updates a stock in the portfolio
   */
  const addOrUpdateStock = useCallback((symbol: string, price: number, quantity: number) => {
    const existingStock = portfolio.getStock(symbol);
    if (existingStock) {
      existingStock.setCurrentPrice(price);
      existingStock.setQuantity(quantity);
    } else {
      const stock = new Stock(symbol, price, quantity);
      portfolio.addStock(stock);
    }
    triggerRefresh();
  }, [portfolio, triggerRefresh]);

  /**
   * Updates allocations for the portfolio
   */
  const updateAllocations = useCallback((allocations: Array<{ symbol: string; targetPercentage: number }>) => {
    try {
      portfolio.setAllocations(allocations);
      triggerRefresh();
      return { success: true, error: null };
    } catch (error) {
      return { success: false, error: (error as Error).message };
    }
  }, [portfolio, triggerRefresh]);

  /**
   * Gets rebalancing recommendations
   */
  const getRebalanceActions = useCallback(() => {
    try {
      return portfolio.rebalance();
    } catch (error) {
      console.error('Rebalance error:', error);
      return [];
    }
  }, [portfolio, refresh]); // eslint-disable-line react-hooks/exhaustive-deps

  /**
   * Gets portfolio summary
   */
  const getSummary = useCallback(() => {
    return portfolio.getSummary();
  }, [portfolio, refresh]); // eslint-disable-line react-hooks/exhaustive-deps

  return {
    portfolio,
    addOrUpdateStock,
    updateAllocations,
    getRebalanceActions,
    getSummary,
  };
};

