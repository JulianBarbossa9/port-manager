interface PortfolioSummaryProps {
  summary: {
    totalValue: number;
    stocks: Array<{
      symbol: string;
      quantity: number;
      price: number;
      value: number;
      currentAllocation: number;
      targetAllocation: number;
    }>;
  };
}

/**
 * Displays a summary of current portfolio holdings
 * 
 * Shows:
 * - Total portfolio value
 * - Each stock's quantity, price, and value
 * - Current vs target allocations
 */
export const PortfolioSummary = ({ summary }: PortfolioSummaryProps) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value);
  };

  const formatPercentage = (value: number) => {
    return `${value.toFixed(2)}%`;
  };

  if (summary.stocks.length === 0) {
    return (
      <div className="card">
        <h2>Portfolio Summary</h2>
        <p className="info-text">No stocks in portfolio yet. Add some stocks to get started!</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Portfolio Summary</h2>
      <div className="summary-header">
        <div className="total-value">
          <span className="label">Total Value:</span>
          <span className="value">{formatCurrency(summary.totalValue)}</span>
        </div>
      </div>

      <div className="table-container">
        <table className="summary-table">
          <thead>
            <tr>
              <th>Symbol</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Value</th>
              <th>Current %</th>
              <th>Target %</th>
            </tr>
          </thead>
          <tbody>
            {summary.stocks.map(stock => (
              <tr key={stock.symbol}>
                <td className="symbol-cell">{stock.symbol}</td>
                <td>{stock.quantity}</td>
                <td>{formatCurrency(stock.price)}</td>
                <td>{formatCurrency(stock.value)}</td>
                <td>{formatPercentage(stock.currentAllocation)}</td>
                <td>
                  {stock.targetAllocation > 0 
                    ? formatPercentage(stock.targetAllocation)
                    : '-'
                  }
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

