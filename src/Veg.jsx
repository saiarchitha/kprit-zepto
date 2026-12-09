import React from "react";
import "./Veg.css";

import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "./Cartslice";

function Veg() {

  const dispatch = useDispatch();

  const cartItems = useSelector(
    globalState => globalState.cart
  );

  const vegetables = [
    { id: 1, name: "Tomatoes", price: 30, emoji: "🍅", weight: "1 kg", offer: "10% OFF" },
    { id: 2, name: "Potatoes", price: 25, emoji: "🥔", weight: "1 kg", offer: "Fresh" },
    { id: 3, name: "Carrots", price: 40, emoji: "🥕", weight: "1 kg", offer: "15% OFF" },
    { id: 4, name: "Broccoli", price: 60, emoji: "🥦", weight: "500 g", offer: "Fresh" },
    { id: 5, name: "Onions", price: 35, emoji: "🧅", weight: "1 kg", offer: "10% OFF" },
    { id: 6, name: "Cucumber", price: 30, emoji: "🥒", weight: "1 kg", offer: "20% OFF" },
    { id: 7, name: "Cauliflower", price: 35, emoji: "🥬", weight: "1 piece", offer: "Fresh" },
    { id: 8, name: "Brinjal", price: 40, emoji: "🍆", weight: "500 g", offer: "Fresh" },
    { id: 9, name: "Green Chilli", price: 20, emoji: "🌶️", weight: "250 g", offer: "10% OFF" },
    { id: 10, name: "Pumpkin", price: 35, emoji: "🎃", weight: "1 kg", offer: "Fresh" },
    { id: 11, name: "Spinach", price: 25, emoji: "🥬", weight: "1 bunch", offer: "Fresh" }
  ];

  return (
    <div className="veg-page">

      {/* NAVBAR */}
      <nav className="veg-navbar">
        <h1 className="veg-logo">zepto<span>.</span></h1>

        <div className="veg-links">
          <a href="#home">Home</a>
          <a href="#vegetables">Veg</a>
          <a href="#nonveg">Non-Veg</a>
          <a href="#about">About Us</a>
        </div>

        <button className="veg-cart">
          🛒 Cart ({cartItems.reduce(
            (total, item) => total + item.quantity, 0
          )})
        </button>
      </nav>

      {/* BANNER */}
      <section className="veg-banner">
        <div>
          <h1>Fresh Vegetables 🥦</h1>
          <p>
            Healthy food, fresh choices and farm-fresh vegetables!
          </p>
          <h3>Up to 20% OFF on selected vegetables</h3>
        </div>

        <div className="veg-banner-image">
          🥕🍅🥬
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="veg-categories">
        <h2>Our Categories</h2>

        <div className="veg-category-list">
          <span>🥬 Leafy Vegetables</span>
          <span>🥕 Root Vegetables</span>
          <span>🍅 Fresh Vegetables</span>
          <span>🌶️ Green Vegetables</span>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="veg-products" id="vegetables">

        <div className="veg-heading">
          <h2>Fresh Vegetables</h2>
          <p>Choose your favourite vegetables</p>
        </div>

        <div className="veg-product-container">

          {vegetables.map((item) => (
            <div className="veg-product-card" key={item.id}>

              <span className="veg-offer">
                {item.offer}
              </span>

              <div className="veg-product-image">
                {item.emoji}
              </div>

              <h3>{item.name}</h3>

              <p className="veg-weight">
                {item.weight}
              </p>

              <h4>₹{item.price}</h4>

              {/* ADD TO CART BUTTON */}
              <button onClick={() => dispatch(addToCart(item))}>
                + Add to Cart
              </button>

            </div>
          ))}

        </div>
      </section>

      {/* FOOTER */}
      <footer className="veg-footer">
        <h2>zepto<span>.</span></h2>
        <p>
          Fresh vegetables delivered to your doorstep ❤️
        </p>
        <p>© 2026 Zepto Grocery Store</p>
      </footer>

    </div>
  );
}

export default Veg;

