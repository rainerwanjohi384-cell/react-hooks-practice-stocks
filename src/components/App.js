import React, { useEffect, useState } from "react";
import StockContainer from "./StockContainer";
import Portfolio from "./Portfolio";

function App() {
  const [stocks, setStocks] = useState([]);
  const [portfolio, setPortfolio] = useState([]);
  const [sortType, setSortType] = useState(null);
  const [filterType, setFilterType] = useState("All");

  // Fetch stocks from API
  useEffect(() => {
    fetch("http://localhost:3001/stocks")
      .then((res) => res.json())
      .then((data) => setStocks(data));
  }, []);

  // Buy a stock
  const buyStock = (stock) => {
    if (!portfolio.find((s) => s.id === stock.id)) {
      setPortfolio([...portfolio, stock]);
    }
  };

  // Sell a stock
  const sellStock = (stock) => {
    setPortfolio(portfolio.filter((s) => s.id !== stock.id));
  };

  // Sort stocks
  const sortedStocks = [...stocks].sort((a, b) => {
    if (sortType === "alphabetical") {
      return a.ticker.localeCompare(b.ticker);
    } else if (sortType === "price") {
      return a.price - b.price;
    }
    return 0;
  });

  // Filter stocks
  const filteredStocks =
    filterType === "All"
      ? sortedStocks
      : sortedStocks.filter((stock) => stock.type === filterType);

  return (
    <div>
      <h1>Flatiron Stock Exchange</h1>

      <div>
        <button onClick={() => setSortType("alphabetical")}>
          Sort Alphabetically
        </button>
        <button onClick={() => setSortType("price")}>Sort by Price</button>
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Tech">Tech</option>
          <option value="Finance">Finance</option>
          <option value="Sports">Sports</option>
          {/* Add more types based on your db.json */}
        </select>
      </div>

      <StockContainer stocks={filteredStocks} handleClick={buyStock} />

      <h2>My Portfolio</h2>
      <Portfolio portfolio={portfolio} handleClick={sellStock} />
    </div>
  );
}

export default App;