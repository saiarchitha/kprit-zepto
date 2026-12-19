
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import QRCode from "react-qr-code";
import { toast } from "react-toastify";

import {
    incrementQuantity,
    decrementQuantity,
    removeFromCart,
    clearCart
} from "./CartSlice";

import "./Cart.css";

function Cart() {

    const dispatch = useDispatch();

    const cartItems = useSelector(
        (state) => state.cart || []
    );

    const totalItems = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const finalAmount = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const upiId = "8978131845@ybl";
    const payeeName = "Zepto Grocery Store";

    const upiPaymentLink = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(payeeName)}&am=${finalAmount.toFixed(2)}&cu=INR`;

    // PLACE ORDER
    const placeOrder = () => {

        if (cartItems.length === 0) {
            toast.error("Your cart is empty!");
            return;
        }

        const newOrder = {
            id: Date.now(),
            date: new Date().toLocaleString(),

            items: cartItems.map((item) => ({
                ...item,
                quantity: item.quantity
            })),

            total: finalAmount,
            status: "Placed"
        };

        const oldOrders = JSON.parse(
            localStorage.getItem("zeptoOrders") || "[]"
        );

        localStorage.setItem(
            "zeptoOrders",
            JSON.stringify([...oldOrders, newOrder])
        );

        dispatch(clearCart());

        toast.success("Order Placed Successfully!");
    };

    return (

        <div className="cart-page">

            <h1>My Cart 🛒</h1>

            {cartItems.length === 0 ? (

                <div className="empty-cart">
                    <h2>Your Cart is Empty! 🛍️</h2>
                    <p>Add some fresh products to your cart.</p>
                </div>

            ) : (

                <>

                    <h3 className="total-items">
                        Total Items: {totalItems}
                    </h3>

                    <div className="cart-items-container">

                        {cartItems.map((item) => (

                            <div
                                key={item.id}
                                className="cart-item"
                            >

                                {/* PRODUCT IMAGE */}
                                <div className="cart-product-image">

                                    {item.image ? (

                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            onError={(e) => {
                                                e.target.style.display = "none";
                                                e.target.nextSibling.style.display = "flex";
                                            }}
                                        />

                                    ) : null}

                                    <div
                                        className="cart-image-fallback"
                                        style={{
                                            display: item.image ? "none" : "flex"
                                        }}
                                    >
                                        {item.emoji || "🛒"}
                                    </div>

                                </div>

                                {/* PRODUCT DETAILS */}
                                <div className="cart-product-details">

                                    <h2>
                                        {item.emoji} {item.name}
                                    </h2>

                                    <p>
                                        Price: ₹{item.price}
                                    </p>

                                    <p>
                                        Weight: {item.weight || item.unit || "1 item"}
                                    </p>

                                    {/* QUANTITY CONTROLS */}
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

                                    <h3 className="item-total">
                                        Total: ₹{(
                                            item.price * item.quantity
                                        ).toFixed(2)}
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

                            </div>

                        ))}

                    </div>

                    {/* CART SUMMARY */}
                    <div className="cart-summary">

                        <h2>
                            Grand Total: ₹{finalAmount.toFixed(2)}
                        </h2>

                        <h3>
                            Scan UPI QR to Pay ₹{finalAmount.toFixed(2)}
                        </h3>

                        <div className="upi-qr-code">

                            <QRCode
                                value={upiPaymentLink}
                                size={200}
                            />

                        </div>

                        <p>
                            UPI ID: <strong>{upiId}</strong>
                        </p>

                        <a href={upiPaymentLink}>
                            Pay ₹{finalAmount.toFixed(2)} using UPI
                        </a>

                        <button
                            type="button"
                            className="place-order-btn"
                            onClick={placeOrder}
                        >
                            Place Order
                        </button>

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
