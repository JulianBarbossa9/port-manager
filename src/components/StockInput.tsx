import { useState, FormEvent } from 'react';

interface StockInputProps {
  addOrUpdateStock: (symbol: string, price: number, quantity: number) => void;
  onStockAdded: () => void;
}

/**
 * Form component for adding or updating stocks in the portfolio
 * 
 * This component demonstrates controlled form inputs in React,
 * a best practice for form handling.
 */
export const StockInput = ({ addOrUpdateStock, onStockAdded }: StockInputProps) => {
  const [symbol, setSymbol] = useState('');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    if (!symbol || !price || !quantity) {
      alert('Please fill in all fields');
      return;
    }

    const priceNum = parseFloat(price);
    const quantityNum = parseInt(quantity, 10);

    if (isNaN(priceNum) || priceNum <= 0) {
      alert('Price must be a positive number');
      return;
    }

    if (isNaN(quantityNum) || quantityNum < 0) {
      alert('Quantity must be a non-negative number');
      return;
    }

    addOrUpdateStock(symbol.toUpperCase(), priceNum, quantityNum);
    onStockAdded();

    // Reset form
    setSymbol('');
    setPrice('');
    setQuantity('');
  };

  return (
    <div className="card">
      <h2>Add/Update Stock</h2>
      <form onSubmit={handleSubmit} className="stock-form">
        <div className="form-group">
          <label htmlFor="symbol">Symbol</label>
          <input
            id="symbol"
            type="text"
            placeholder="e.g., AAPL"
            value={symbol}
            onChange={(e) => setSymbol(e.target.value)}
            className="input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="price">Current Price ($)</label>
          <input
            id="price"
            type="number"
            step="0.01"
            placeholder="e.g., 175.50"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="quantity">Quantity (shares)</label>
          <input
            id="quantity"
            type="number"
            placeholder="e.g., 10"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="input"
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Add Stock
        </button>
      </form>
    </div>
  );
};

