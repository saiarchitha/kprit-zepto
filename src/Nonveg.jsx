
import React, { useState } from "react";
import "./Nonveg.css";

function NonVeg() {
  const [cart, setCart] = useState([]);

  const products = [
    { id: 1, name: "Chicken", price: 180, weight: "1 kg", emoji: "🍗" },
    { id: 2, name: "Fresh Fish", price: 150, weight: "1 kg", emoji: "🐟" },
    { id: 3, name: "Eggs", price: 70, weight: "12 pieces", emoji: "🥚" },
    { id: 4, name: "Prawns", price: 220, weight: "500 g", emoji: "🍤" },
    { id: 5, name: "Chicken Wings", price: 200, weight: "500 g", emoji: "🍗" },
    { id: 6, name: "Crab", price: 300, weight: "500 g", emoji: "🦀" },
    { id: 7, name: "Salmon", price: 450, weight: "500 g", emoji: "🐠" },
    { id: 8, name: "Boiled Eggs", price: 60, weight: "6 pieces", emoji: "🥚" }
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div className="nonveg-page">

      {/* NAVBAR */}
      <nav className="nonveg-navbar">
        <h1 className="nonveg-logo">zepto<span>.</span></h1>

        <div className="nonveg-links">
          <a href="#home">Home</a>
          <a href="#veg">Veg</a>
          <a href="#nonveg-products">Non-Veg</a>
          <a href="#about">About Us</a>
        </div>

        <button className="nonveg-cart">
          🛒 Cart ({cart.length})
        </button>
      </nav>

      {/* BANNER */}
      <section className="nonveg-banner">
        <div>
          <h1>Fresh Non-Veg Products 🍗</h1>
          <p>
            Quality chicken, fish, eggs and seafood
            delivered fresh to your doorstep.
          </p>
          <h3>Freshness You Can Trust!</h3>
        </div>

        <div className="nonveg-banner-image">
          🍗 🐟 🍤
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="nonveg-categories">
        <h2>Shop Non-Veg Categories</h2>

        <div className="nonveg-category-list">
          <span>🍗 Chicken</span>
          <span>🐟 Fish</span>
          <span>🥚 Eggs</span>
          <span>🍤 Seafood</span>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="nonveg-products" id="nonveg-products">
        <div className="nonveg-heading">
          <h2>Our Non-Veg Products</h2>
          <p>Choose your favourite products</p>
        </div>

        <div className="nonveg-product-container">
          {products.map((item) => (
            <div className="nonveg-card" key={item.id}>

              <div className="nonveg-product-image">
                {item.emoji}
              </div>

              <h3>{item.name}</h3>
              <p>{item.weight}</p>
              <h4>₹{item.price}</h4>

              <button onClick={() => addToCart(item)}>
                + ADD
              </button>

            </div>
          ))}
        </div>
      </section>

      {/* CART */}
      <section className="nonveg-cart-summary">
        <h2>🛒 Your Cart</h2>
        <p>Total Items: {cart.length}</p>
        <h3>
          Total Amount: ₹
          {cart.reduce((total, item) => total + item.price, 0)}
        </h3>

        {cart.length > 0 && (
          <button onClick={() => setCart([])}>
            Clear Cart
          </button>
        )}
      </section>

      {/* FOOTER */}
      <footer className="nonveg-footer">
        <h2>zepto<span>.</span></h2>
        <p>Quality products delivered with care ❤️</p>
        <p>© 2026 Zepto Grocery Store</p>
      </footer>

    </div>
  );
}

export default NonVeg;
