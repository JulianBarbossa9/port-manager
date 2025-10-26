import { useState, useEffect } from 'react';
import { usePortfolio } from '../hooks/usePortfolio';
import { StockInput } from './StockInput';
import { AllocationInput } from './AllocationInput';
import { PortfolioSummary } from './PortfolioSummary';
import { RebalanceView } from './RebalanceView';

/**
 * Main component that orchestrates the portfolio management UI
 * 
 * Component Architecture:
 * - PortfolioManager (this): Main container and state coordinator
 *   - StockInput: Form to add/update stocks
 *   - AllocationInput: Form to set target allocations
 *   - PortfolioSummary: Displays current portfolio holdings
 *   - RebalanceView: Shows rebalancing recommendations
 * 
 * This follows the "container/presenter" pattern where this component
 * manages state and child components handle presentation.
 */
export const PortfolioManager = () => {
  const { addOrUpdateStock, updateAllocations, getRebalanceActions, getSummary } = usePortfolio();
  const [summary, setSummary] = useState(getSummary());
  const [rebalanceActions, setRebalanceActions] = useState(getRebalanceActions());
  const [activeTab, setActiveTab] = useState<'stocks' | 'allocations' | 'rebalance'>('stocks');

  /**
   * Refreshes the portfolio data
   * Called after any changes to stocks or allocations
   */
  const refreshData = () => {
    setSummary(getSummary());
    setRebalanceActions(getRebalanceActions());
  };

  /**
   * Initialize with sample data for demonstration
   * In a real app, this would load from an API or local storage
   */
  useEffect(() => {
    // Add some sample stocks
    addOrUpdateStock('META', 300, 10);
    addOrUpdateStock('AAPL', 175, 30);
    addOrUpdateStock('GOOGL', 140, 15);
    
    // Set sample allocations
    updateAllocations([
      { symbol: 'META', targetPercentage: 40 },
      { symbol: 'AAPL', targetPercentage: 35 },
      { symbol: 'GOOGL', targetPercentage: 25 },
    ]);
    
    refreshData();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleStockAdded = () => {
    refreshData();
  };

  const handleAllocationsUpdated = () => {
    refreshData();
  };

  return (
    <div className="portfolio-manager">
      <header className="header">
        <h1>📊 Portfolio Manager</h1>
        <p className="subtitle">Rebalance your portfolio with confidence</p>
      </header>

      <div className="tabs">
        <button
          className={`tab ${activeTab === 'stocks' ? 'active' : ''}`}
          onClick={() => setActiveTab('stocks')}
        >
          Stocks
        </button>
        <button
          className={`tab ${activeTab === 'allocations' ? 'active' : ''}`}
          onClick={() => setActiveTab('allocations')}
        >
          Target Allocation
        </button>
        <button
          className={`tab ${activeTab === 'rebalance' ? 'active' : ''}`}
          onClick={() => setActiveTab('rebalance')}
        >
          Rebalance
        </button>
      </div>

      <div className="content">
        {activeTab === 'stocks' && (
          <div className="section">
            <StockInput onStockAdded={handleStockAdded} addOrUpdateStock={addOrUpdateStock} />
            <PortfolioSummary summary={summary} />
          </div>
        )}

        {activeTab === 'allocations' && (
          <div className="section">
            <AllocationInput
              stocks={summary.stocks.map(s => s.symbol)}
              onAllocationsUpdated={handleAllocationsUpdated}
              updateAllocations={updateAllocations}
            />
          </div>
        )}

        {activeTab === 'rebalance' && (
          <div className="section">
            <RebalanceView actions={rebalanceActions} totalValue={summary.totalValue} />
          </div>
        )}
      </div>
    </div>
  );
};

