import React from "react";
import Stock from "./Stock";

function Portfolio({ portfolio, handleClick }) {
  return (
    <div>
      {portfolio.map((stock) => (
        <Stock key={stock.id} stock={stock} handleClick={handleClick} />
      ))}
    </div>
  );
}

export default Portfolio;