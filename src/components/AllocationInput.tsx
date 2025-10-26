import { useState, FormEvent, useEffect } from 'react';

interface AllocationInputProps {
  stocks: string[];
  updateAllocations: (allocations: Array<{ symbol: string; targetPercentage: number }>) => { success: boolean; error: string | null };
  onAllocationsUpdated: () => void;
}

/**
 * Component for setting target portfolio allocations
 * 
 * Key features:
 * - Dynamic form based on available stocks
 * - Real-time validation that allocations sum to 100%
 * - Clear feedback to user
 */
export const AllocationInput = ({ stocks, updateAllocations, onAllocationsUpdated }: AllocationInputProps) => {
  const [allocations, setAllocations] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);

  // Initialize allocations when stocks change
  useEffect(() => {
    const initial: Record<string, string> = {};
    stocks.forEach(symbol => {
      initial[symbol] = allocations[symbol] || '';
    });
    setAllocations(initial);
  }, [stocks]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleAllocationChange = (symbol: string, value: string) => {
    setAllocations(prev => ({
      ...prev,
      [symbol]: value,
    }));
    setError(null);
  };

  const calculateTotal = (): number => {
    return Object.values(allocations).reduce((sum, val) => {
      const num = parseFloat(val);
      return sum + (isNaN(num) ? 0 : num);
    }, 0);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    // Convert to array format
    const allocationsArray = Object.entries(allocations)
      .filter(([, value]) => value !== '')
      .map(([symbol, value]) => ({
        symbol,
        targetPercentage: parseFloat(value),
      }));

    if (allocationsArray.length === 0) {
      setError('Please set at least one allocation');
      return;
    }

    // Validate all are positive
    const hasNegative = allocationsArray.some(a => a.targetPercentage < 0);
    if (hasNegative) {
      setError('Allocations must be positive numbers');
      return;
    }

    const result = updateAllocations(allocationsArray);
    if (result.success) {
      onAllocationsUpdated();
      setError(null);
    } else {
      setError(result.error);
    }
  };

  const total = calculateTotal();
  const isValid = Math.abs(total - 100) < 0.01;

  return (
    <div className="card">
      <h2>Set Target Allocation</h2>
      <p className="info-text">
        Define what percentage of your portfolio each stock should represent.
        Total must equal 100%.
      </p>

      {stocks.length === 0 ? (
        <p className="warning">Add some stocks first before setting allocations.</p>
      ) : (
        <form onSubmit={handleSubmit} className="allocation-form">
          {stocks.map(symbol => (
            <div key={symbol} className="form-group allocation-row">
              <label htmlFor={`allocation-${symbol}`}>{symbol}</label>
              <div className="input-with-suffix">
                <input
                  id={`allocation-${symbol}`}
                  type="number"
                  step="0.01"
                  min="0"
                  max="100"
                  placeholder="0"
                  value={allocations[symbol] || ''}
                  onChange={(e) => handleAllocationChange(symbol, e.target.value)}
                  className="input"
                />
                <span className="suffix">%</span>
              </div>
            </div>
          ))}

          <div className={`total-row ${isValid ? 'valid' : 'invalid'}`}>
            <strong>Total:</strong>
            <strong>{total.toFixed(2)}%</strong>
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="btn btn-primary" disabled={!isValid}>
            Save Allocations
          </button>
        </form>
      )}
    </div>
  );
};

