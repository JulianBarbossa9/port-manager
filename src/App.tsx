import { PortfolioManager } from './components/PortfolioManager';
import './App.css';

/**
 * Root application component
 * 
 * This is the entry point for the React application.
 * It simply renders the PortfolioManager component which
 * contains all the portfolio management functionality.
 */
function App() {
  return (
    <div className="app">
      <PortfolioManager />
    </div>
  );
}

export default App;

