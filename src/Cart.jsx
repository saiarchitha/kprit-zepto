
import React from "react";
import { useSelector } from "react-redux";

function Cart() {

  let cartItems = useSelector(
    state => state.cart
  );

  return (
    <div className="cart-page">

      <h1>My Cart 🛒</h1>

      {cartItems.length === 0 ? (

        <h2>Cart is Empty</h2>

      ) : (

        cartItems.map((item) => (

          <div key={item.id} className="cart-item">

            <h2>{item.emoji} {item.name}</h2>

            <p>Price: ₹{item.price}</p>

            <p>Quantity: {item.quantity}</p>

            <h3>
              Total: ₹{item.price * item.quantity}
            </h3>

          </div>

        ))

      )}

    </div>
  );
}

export default Cart;


