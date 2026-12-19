
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {

  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  // Scroll to Categories section
  const scrollToCategories = () => {
    const categories = document.getElementById("categories");

    if (categories) {
      categories.scrollIntoView({
        behavior: "smooth"
      });
    }
  };

  // Search products and categories
  const handleSearch = (e) => {
    e.preventDefault();

    const value = search.toLowerCase().trim();

    if (!value) {
      return;
    }

    if (
      value.includes("cake") ||
      value.includes("dessert") ||
      value.includes("sweet") ||
      value.includes("ice cream") ||
      value.includes("brownie") ||
      value.includes("donut")
    ) {
      navigate("/desserts");
    }
    else if (
      value.includes("chicken") ||
      value.includes("fish") ||
      value.includes("egg") ||
      value.includes("prawn") ||
      value.includes("meat")
    ) {
      navigate("/nonveg");
    }
    else if (
      value.includes("veg") ||
      value.includes("fruit") ||
      value.includes("vegetable") ||
      value.includes("potato") ||
      value.includes("tomato")
    ) {
      navigate("/veg");
    }
    else {
      alert("Sorry! Product not found. Try another search.");
    }
  };

  // Popular search suggestions
  const popularSearch = (item) => {
    setSearch(item);
  };

  return (

    <div className="home-page">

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

          <button
            type="button"
            onClick={scrollToCategories}
          >
            Shop Now →
          </button>

        </div>

        <div className="home-banner">
          🛒
          <div>🥦 🍅 🥕 🍎</div>
        </div>

      </section>

      {/* SEARCH BAR */}
      <section className="home-search-section">

        <h2>What are you looking for today? 🔍</h2>

        <form
          className="home-search-bar"
          onSubmit={handleSearch}
        >

          <span>🔍</span>

          <input
            type="text"
            placeholder="Search for vegetables, chicken, cakes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button type="submit">
            Search
          </button>

        </form>

        <div className="popular-searches">

          <strong>Popular Searches:</strong>

          <button type="button" onClick={() => popularSearch("Vegetables")}>
            🥦 Vegetables
          </button>

          <button type="button" onClick={() => popularSearch("Chicken")}>
            🍗 Chicken
          </button>

          <button type="button" onClick={() => popularSearch("Ice Cream")}>
            🍨 Ice Cream
          </button>

          <button type="button" onClick={() => popularSearch("Cake")}>
            🍰 Cakes
          </button>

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
            <Link to="/veg">Explore Now →</Link>
          </div>

          <div className="home-category-card">
            <div>🍗</div>
            <h3>Non-Veg</h3>
            <p>Fresh chicken, fish and eggs</p>
            <Link to="/nonveg">Explore Now →</Link>
          </div>

          <div className="home-category-card">
            <div>🍰</div>
            <h3>Desserts</h3>
            <p>Delicious cakes, ice creams and sweets</p>
            <Link to="/desserts">Explore Now →</Link>
          </div>

        </div>

      </section>

      {/* TRENDING PRODUCTS */}
      <section className="home-trending">

        <h2>🔥 Trending Now</h2>

        <p>Explore some of our favourite categories</p>

        <div className="trending-container">

          <Link to="/veg" className="trending-card">
            <span>🥑</span>
            <h3>Fresh Vegetables</h3>
            <p>Healthy and fresh</p>
            <strong>Shop Now →</strong>
          </Link>

          <Link to="/nonveg" className="trending-card">
            <span>🍗</span>
            <h3>Fresh Chicken</h3>
            <p>Quality non-veg products</p>
            <strong>Shop Now →</strong>
          </Link>

          <Link to="/desserts" className="trending-card">
            <span>🍨</span>
            <h3>Ice Cream & Sweets</h3>
            <p>Make your day sweeter</p>
            <strong>Shop Now →</strong>
          </Link>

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

      {/* WHY CHOOSE ZEPTO */}
      <section className="home-about" id="about">

        <h2>Why Choose Zepto? 💚</h2>

        <p>
          Zepto makes grocery shopping easy and convenient.
          Shop for fresh vegetables, fruits, non-veg products,
          delicious desserts and daily essentials from the
          comfort of your home. We focus on quality,
          convenience and affordability.
        </p>

        <div className="home-benefits">

          <div>
            <span>🚚</span>
            <h3>Quick Delivery</h3>
            <p>Get your essentials delivered quickly.</p>
          </div>

          <div>
            <span>🌱</span>
            <h3>Quality Products</h3>
            <p>Fresh and carefully selected products.</p>
          </div>

          <div>
            <span>💳</span>
            <h3>Easy Payments</h3>
            <p>Convenient UPI payment options.</p>
          </div>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="home-footer">

        <h2>
          zepto<span>.</span>
        </h2>

        <p>
          Your daily essentials, delivered with love ❤️
        </p>

        <p>
          © 2026 Zepto Grocery Store. All rights reserved.
        </p>

      </footer>

    </div>

  );
}

export default Home;
