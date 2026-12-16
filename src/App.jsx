
import React from "react";

import {
  BrowserRouter,
  Link,
  Route,
  Routes
} from "react-router-dom";

import { useSelector } from "react-redux";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Home from "./Home";
import Veg from "./Veg";
import NonVeg from "./Nonveg";
import Aboutus from "./Aboutus";
import Cart from "./Cart";

import "./App.css";

function App() {

  // Get cart items from Redux store
  const cartItems = useSelector(
    (state) => state.cart
  );

  // Calculate total cart items
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <BrowserRouter>

      <div className="app">

        {/* Toast Notifications */}
        <ToastContainer
          position="top-right"
          autoClose={2000}
          theme="colored"
        />

        {/* Navigation Bar */}
        <nav className="navbar">

          <h2 className="logo">Zepto</h2>

          <div className="nav-links">

            <Link to="/">Home</Link>

            <Link to="/veg">Veg</Link>

            <Link to="/nonveg">NonVeg</Link>

            <Link to="/aboutus">About Us</Link>

            <Link to="/cart">
              🛒 Cart ({totalItems})
            </Link>

          </div>

        </nav>

        {/* Page Content */}
        <main className="page-content">

          <Routes>

            <Route path="/" element={<Home />} />

            <Route path="/home" element={<Home />} />

            <Route path="/veg" element={<Veg />} />

            <Route path="/nonveg" element={<NonVeg />} />

            <Route path="/aboutus" element={<Aboutus />} />

            <Route path="/cart" element={<Cart />} />

          </Routes>

        </main>

      </div>

    </BrowserRouter>
  );
}

export default App;
