import { RebalanceAction } from '../models/Portfolio';

interface RebalanceViewProps {
  actions: RebalanceAction[];
  totalValue: number;
}

/**
 * Displays rebalancing recommendations
 * 
 * This component shows the user exactly what trades to make to
 * achieve their target portfolio allocation.
 * 
 * The UI uses color coding:
 * - Green: Buy recommendations
 * - Red: Sell recommendations
 * - Gray: Hold (no action needed)
 */
export const RebalanceView = ({ actions, totalValue }: RebalanceViewProps) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value);
  };

  const formatPercentage = (value: number) => {
    return `${value.toFixed(2)}%`;
  };

  if (actions.length === 0) {
    return (
      <div className="card">
        <h2>Rebalance Recommendations</h2>
        <p className="info-text">
          Set up your stocks and target allocations first, then come back here to see
          rebalancing recommendations.
        </p>
      </div>
    );
  }

  const buyActions = actions.filter(a => a.action === 'BUY');
  const sellActions = actions.filter(a => a.action === 'SELL');
  const holdActions = actions.filter(a => a.action === 'HOLD');

  return (
    <div className="card">
      <h2>Rebalance Recommendations</h2>
      
      <div className="rebalance-summary">
        <p className="info-text">
          Based on your target allocations, here's what you need to do to rebalance your portfolio:
        </p>
        <div className="portfolio-value">
          <span className="label">Current Portfolio Value:</span>
          <span className="value">{formatCurrency(totalValue)}</span>
        </div>
      </div>

      <div className="actions-container">
        {buyActions.length > 0 && (
          <div className="action-section buy-section">
            <h3>🟢 Buy</h3>
            {buyActions.map(action => (
              <div key={action.symbol} className="action-card buy">
                <div className="action-header">
                  <span className="symbol">{action.symbol}</span>
                  <span className="action-label">BUY {action.quantity} shares</span>
                </div>
                <div className="action-details">
                  <div className="detail-row">
                    <span>Current:</span>
                    <span>{action.currentQuantity} shares ({formatPercentage(action.currentPercentage)})</span>
                  </div>
                  <div className="detail-row">
                    <span>Target:</span>
                    <span>{action.targetQuantity} shares ({formatPercentage(action.targetPercentage)})</span>
                  </div>
                  <div className="detail-row highlight">
                    <span>Value Change:</span>
                    <span>{formatCurrency(action.targetValue - action.currentValue)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {sellActions.length > 0 && (
          <div className="action-section sell-section">
            <h3>🔴 Sell</h3>
            {sellActions.map(action => (
              <div key={action.symbol} className="action-card sell">
                <div className="action-header">
                  <span className="symbol">{action.symbol}</span>
                  <span className="action-label">SELL {action.quantity} shares</span>
                </div>
                <div className="action-details">
                  <div className="detail-row">
                    <span>Current:</span>
                    <span>{action.currentQuantity} shares ({formatPercentage(action.currentPercentage)})</span>
                  </div>
                  <div className="detail-row">
                    <span>Target:</span>
                    <span>{action.targetQuantity} shares ({formatPercentage(action.targetPercentage)})</span>
                  </div>
                  <div className="detail-row highlight">
                    <span>Value Change:</span>
                    <span>{formatCurrency(action.targetValue - action.currentValue)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {holdActions.length > 0 && (
          <div className="action-section hold-section">
            <h3>⚪️ Hold</h3>
            {holdActions.map(action => (
              <div key={action.symbol} className="action-card hold">
                <div className="action-header">
                  <span className="symbol">{action.symbol}</span>
                  <span className="action-label">HOLD - Already balanced</span>
                </div>
                <div className="action-details">
                  <div className="detail-row">
                    <span>Position:</span>
                    <span>{action.currentQuantity} shares ({formatPercentage(action.currentPercentage)})</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

