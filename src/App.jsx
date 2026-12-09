
import React from "react";
import {
  BrowserRouter,
  Link,
  Route,
  Routes
} from "react-router-dom";

import Home from "./Home";
import Veg from "./Veg";
import NonVeg from "./Nonveg";
import AboutUs from "./aboutus";
import Cart from "./Cart";

import { useSelector } from "react-redux";

import "./App.css";

function App() {

  const cartItems = useSelector(
    globalState => globalState.cart
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity, 0
  );

  return (
    <BrowserRouter>
      <div className="app">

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

        <main className="page-content">

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/veg" element={<Veg />} />
            <Route path="/nonveg" element={<NonVeg />} />
            <Route path="/aboutus" element={<AboutUs />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>

        </main>

      </div>
    </BrowserRouter>
  );
}

export default App;
