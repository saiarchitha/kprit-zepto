
import React, { useState, useEffect } from "react";
import "./Orders.css";

function Orders() {

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const savedOrders = JSON.parse(
      localStorage.getItem("zeptoOrders") || "[]"
    );

    setOrders(savedOrders);
  }, []);

  return (
    <div className="orders-page">

      <h1>My Orders</h1>

      <p>View your previous orders here</p>

      {orders.length === 0 ? (

        <div className="no-orders">
          <h2>No Orders Yet!</h2>
          <p>You haven't placed any orders.</p>
        </div>

      ) : (

        orders.map((order, index) => (

          <div className="order-card" key={order.id || index}>

            <div className="order-header">

              <h3>Order #{order.id}</h3>

              <span className="order-status">
                {order.status || "Placed"}
              </span>

            </div>

            <p>
              Order Date: {order.date}
            </p>

            <div className="order-products">

              {order.items.map((item, i) => (

                <div className="order-item" key={item.id || i}>

                  <h4>{item.name}</h4>

                  <p>Quantity: {item.quantity}</p>

                  <p>Price: ₹{item.price}</p>

                  <p>
                    Subtotal: ₹{item.price * item.quantity}
                  </p>

                </div>

              ))}

            </div>

            <h3 className="order-total">
              Total Amount: ₹{order.total}
            </h3>

          </div>

        ))

      )}

    </div>
  );
}

export default Orders;
