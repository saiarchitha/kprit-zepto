
import React from "react";

import {
  BrowserRouter,
  Link,
  Route,
  Routes
} from "react-router-dom";

import { useSelector } from "react-redux";
import { ToastContainer } from "react-toastify";

import {
  FaHome,
  FaLeaf,
  FaDrumstickBite,
  FaInfoCircle,
  FaShoppingCart,
  FaBirthdayCake,
  FaClipboardList
} from "react-icons/fa";

import "react-toastify/dist/ReactToastify.css";

import Home from "./Home";
import Veg from "./Veg";
import NonVeg from "./Nonveg";
import Aboutus from "./Aboutus";
import Cart from "./Cart";
import Desserts from "./Desserts";
import Orders from "./Orders";

import "./App.css";

function App() {

  // Get cart items from Redux store
  const cartItems = useSelector(
    (state) => state.cart || []
  );

  // Calculate total cart items
  const totalItems = cartItems.reduce(
    (total, item) => total + (item.quantity || 0),
    0
  );

  return (
    <BrowserRouter>

      <div className="app">

        {/* Toast Notifications */}
        <ToastContainer
          position="top-right"
          autoClose={2000}
          hideProgressBar={false}
          newestOnTop={true}
          closeOnClick
          pauseOnHover
          draggable
          theme="colored"
        />

        {/* Navigation Bar */}
        <nav className="navbar">

          <h2 className="logo">Zepto</h2>

          <div className="nav-links">

            <Link to="/">
              <FaHome /> Home
            </Link>

            <Link to="/veg">
              <FaLeaf /> Veg
            </Link>

            <Link to="/nonveg">
              <FaDrumstickBite /> NonVeg
            </Link>

            <Link to="/desserts">
              <FaBirthdayCake /> Desserts
            </Link>

            <Link to="/aboutus">
              <FaInfoCircle /> About Us
            </Link>

            <Link to="/cart">
              <FaShoppingCart /> Cart ({totalItems})
            </Link>

            <Link to="/orders">
              <FaClipboardList /> My Orders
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

            <Route path="/desserts" element={<Desserts />} />

            <Route path="/aboutus" element={<Aboutus />} />

            <Route path="/cart" element={<Cart />} />

            <Route path="/orders" element={<Orders />} />

          </Routes>

        </main>

      </div>

    </BrowserRouter>
  );
}

export default App;
