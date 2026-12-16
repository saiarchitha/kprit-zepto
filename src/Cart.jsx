
import React from "react";
import { useSelector, useDispatch } from "react-redux";

import {
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
  clearCart
} from "./CartSlice";

import "./Cart.css";

function Cart() {

  const dispatch = useDispatch();

  // Get cart items from Redux store
  const cartItems = useSelector(
    (state) => state.cart || []
  );

  // Calculate total quantity
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Calculate grand total
  const grandTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (

    <div className="cart-page">

      <h1>My Cart 🛒</h1>

      {cartItems.length === 0 ? (

        <div className="empty-cart">

          <h2>Your Cart is Empty! 🛍️</h2>

          <p>
            Add some fresh products to your cart.
          </p>

        </div>

      ) : (

        <>

          <h3>
            Total Items: {totalItems}
          </h3>

          {cartItems.map((item) => (

            <div key={item.id} className="cart-item">

              <h2>
                {item.emoji} {item.name}
              </h2>

              <p>
                Price: ₹{item.price}
              </p>

              <div className="quantity-controls">

                <button
                  type="button"
                  onClick={() =>
                    dispatch(decrementQuantity(item.id))
                  }
                  disabled={item.quantity <= 1}
                >
                  -
                </button>

                <span>
                  {item.quantity}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    dispatch(incrementQuantity(item.id))
                  }
                >
                  +
                </button>

              </div>

              <h3>
                Total: ₹{item.price * item.quantity}
              </h3>

              <button
                type="button"
                className="remove-btn"
                onClick={() =>
                  dispatch(removeFromCart(item.id))
                }
              >
                🗑️ Remove
              </button>

            </div>

          ))}

          {/* CART SUMMARY */}
          <div className="cart-summary">

            <h2>
              Grand Total: ₹{grandTotal}
            </h2>

            <button
              type="button"
              className="clear-btn"
              onClick={() => dispatch(clearCart())}
            >
              Clear Cart
            </button>

          </div>

        </>

      )}

    </div>

  );
}

export default Cart;
