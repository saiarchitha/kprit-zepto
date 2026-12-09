
import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home-page">

      {/* NAVBAR */}
      <nav className="home-navbar">
        <h1 className="home-logo">zepto<span>.</span></h1>

        <div className="home-links">
          <a href="#home">Home</a>
          <a href="#categories">Categories</a>
          <a href="#offers">Offers</a>
          <a href="#about">About Us</a>
        </div>

        <button className="home-cart">🛒 Cart</button>
      </nav>

      {/* HERO SECTION */}
      <section className="home-hero" id="home">

        <div className="home-text">
          <h1>
            Groceries Delivered
            <br />
            <span>In Minutes!</span>
          </h1>

          <p>
            Fresh vegetables, fruits and daily essentials
            delivered straight to your doorstep.
          </p>

          <button onClick={() =>
            document.getElementById("categories").scrollIntoView({
              behavior: "smooth"
            })
          }>
            Shop Now →
          </button>
        </div>

        <div className="home-banner">
          🛒
          <div>🥦 🍅 🥕 🍎</div>
        </div>

      </section>

      {/* FEATURES */}
      <section className="home-features">
        <div>
          <h2>⚡</h2>
          <h3>Fast Delivery</h3>
          <p>Quick delivery to your doorstep</p>
        </div>

        <div>
          <h2>🥬</h2>
          <h3>Fresh Products</h3>
          <p>Fresh and quality groceries</p>
        </div>

        <div>
          <h2>💰</h2>
          <h3>Best Prices</h3>
          <p>Affordable prices every day</p>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="home-categories" id="categories">

        <h2>Shop By Category</h2>
        <p>Everything you need in one place</p>

        <div className="home-category-container">

          <div className="home-category-card">
            <div>🥦</div>
            <h3>Vegetables</h3>
            <p>Fresh farm vegetables</p>
            <a href="#veg">Explore Now →</a>
          </div>

          <div className="home-category-card">
            <div>🍗</div>
            <h3>Non-Veg</h3>
            <p>Fresh chicken, fish and eggs</p>
            <a href="#nonveg">Explore Now →</a>
          </div>

          <div className="home-category-card">
            <div>🍎</div>
            <h3>Fruits</h3>
            <p>Healthy and fresh fruits</p>
            <a href="#fruits">Explore Now →</a>
          </div>

          <div className="home-category-card">
            <div>🥛</div>
            <h3>Dairy Products</h3>
            <p>Milk, butter and cheese</p>
            <a href="#dairy">Explore Now →</a>
          </div>

        </div>
      </section>

      {/* DISCOUNT COUPONS */}
      <section className="home-offers" id="offers">

        <h2>Exciting Offers For You 🎉</h2>

        <div className="home-offer-container">

          <div className="home-offer-card">
            <h3>50% OFF</h3>
            <p>On your first order</p>
            <strong>FIRST50</strong>
          </div>

          <div className="home-offer-card">
            <h3>₹100 OFF</h3>
            <p>On orders above ₹499</p>
            <strong>SAVE100</strong>
          </div>

          <div className="home-offer-card">
            <h3>20% OFF</h3>
            <p>On fresh vegetables</p>
            <strong>VEG20</strong>
          </div>

        </div>
      </section>

      {/* ABOUT */}
      <section className="home-about" id="about">
        <h2>Why Choose Zepto?</h2>

        <p>
          Zepto makes grocery shopping easy and convenient.
          Shop for fresh vegetables, fruits, non-veg products
          and daily essentials from the comfort of your home.
          We focus on quality, convenience and affordability.
        </p>
      </section>

      {/* FOOTER */}
      <footer className="home-footer">
        <h2>zepto<span>.</span></h2>
        <p>Your daily essentials, delivered with love ❤️</p>
        <p>© 2026 Zepto Grocery Store</p>
      </footer>

    </div>
  );
}

export default Home;

