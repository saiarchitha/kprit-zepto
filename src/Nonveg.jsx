
import React from "react";
import "./Nonveg.css";

import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "./CartSlice";
import { toast } from "react-toastify";

function NonVeg() {

  const dispatch = useDispatch();

  // Get cart items from Redux store
  const cartItems = useSelector(
    (state) => state.cart || []
  );

  // Non-Veg products
  const products = [
    { id: "nonveg-1", name: "Chicken", price: 180, weight: "1 kg", emoji: "🍗" },
    { id: "nonveg-2", name: "Fresh Fish", price: 150, weight: "1 kg", emoji: "🐟" },
    { id: "nonveg-3", name: "Eggs", price: 70, weight: "12 pieces", emoji: "🥚" },
    { id: "nonveg-4", name: "Prawns", price: 220, weight: "500 g", emoji: "🍤" },
    { id: "nonveg-5", name: "Chicken Wings", price: 200, weight: "500 g", emoji: "🍗" },
    { id: "nonveg-6", name: "Crab", price: 300, weight: "500 g", emoji: "🦀" },
    { id: "nonveg-7", name: "Salmon", price: 450, weight: "500 g", emoji: "🐠" },
    { id: "nonveg-8", name: "Boiled Eggs", price: 60, weight: "6 pieces", emoji: "🥚" }
  ];

  // Add product to cart
  const handleAddToCart = (product) => {

    dispatch(addToCart(product));

    toast.success(product.name + " added to cart!");

  };

  // Calculate total quantity
  const totalItems = cartItems.reduce(
    (total, item) => total + (item.quantity || 0),
    0
  );

  // Calculate total amount
  const totalAmount = cartItems.reduce(
    (total, item) => total + (item.price * item.quantity),
    0
  );

  return (

    <div className="nonveg-page">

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
      <section
        className="nonveg-products"
        id="nonveg-products"
      >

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

              <button
                type="button"
                onClick={() => handleAddToCart(item)}
              >
                + ADD
              </button>

            </div>

          ))}

        </div>

      </section>


      {/* CART SUMMARY */}
      <section className="nonveg-cart-summary">

        <h2>🛒 Your Cart</h2>

        <p>
          Total Items: {totalItems}
        </p>

        <h3>
          Total Amount: ₹{totalAmount}
        </h3>

      </section>


      {/* FOOTER */}
      <footer className="nonveg-footer">

        <h2>
          zepto<span>.</span>
        </h2>

        <p>
          Quality products delivered with care ❤️
        </p>

        <p>
          © 2026 Zepto Grocery Store. All rights reserved.
        </p>

      </footer>

    </div>

  );
}

export default NonVeg;
