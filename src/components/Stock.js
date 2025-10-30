import React from "react";

function Stock({ stock, handleClick }) {
  return (
    <div
      onClick={() => handleClick(stock)}
      style={{
        border: "1px solid gray",
        padding: "10px",
        margin: "5px",
        cursor: "pointer",
      }}
    >
      <h3>{stock.ticker}</h3>
      <p>Price: ${stock.price}</p>
      <p>Type: {stock.type}</p>
    </div>
  );
}

export default Stock;