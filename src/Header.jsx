import React from "react";

export default function Header({ productsCount, dark, setDark, clear, openAdd }) {
  return (
    <div className="header">
      <div>
        <h1>Your Wishlist</h1>
        <p>There are {productsCount} products in this list</p>
      </div>
      <div className="actions">
        <button onClick={openAdd} className="btn green">+ Add Item</button>
        <button onClick={() => setDark((d) => !d)} className="btn gray">
          {dark ? "Light Mode" : "Dark Mode"}
        </button>
        <button onClick={clear} className="btn red">Remove All</button>
      </div>
    </div>
  );
}
