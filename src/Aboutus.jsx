
import React from "react";
import "./Aboutus.css";
import { Link } from "react-router-dom";

function Aboutus() {
  return (
    <div className="about-page">

      {/* NAVBAR */}
      <nav className="about-navbar">

        <h1 className="about-logo">
          zepto<span>.</span>
        </h1>

        <div className="about-links">
          <Link to="/">Home</Link>
          <Link to="/veg">Veg</Link>
          <Link to="/nonveg">Non-Veg</Link>
          <Link to="/about">About Us</Link>
          <Link to="/aboutus">About Us</Link>
        </div>

        <button className="about-cart">
          🛒 My Cart
        </button>

      </nav>

      {/* HERO SECTION */}
      <section className="about-hero">

        <h1>About Us</h1>

        <p>
          Making Grocery Shopping Simple, Fresh and Convenient!
        </p>

        <button onClick={() =>
          document.getElementById("about-story").scrollIntoView({
            behavior: "smooth"
          })
        }>
          Discover More →
        </button>

      </section>

      {/* OUR STORY */}
      <section className="about-story" id="about-story">

        <div className="about-image">
          🛒
          <div>🥦 🍅 🥕 🍎</div>
        </div>

        <div className="about-content">

          <h2>Who We Are</h2>

          <p>
            Welcome to Zepto, your online grocery shopping
            destination. We make shopping simple, easy and
            convenient by bringing everyday essentials
            directly to your doorstep.
          </p>

          <p>
            From fresh vegetables and fruits to quality
            non-vegetarian products and daily essentials,
            we provide a convenient shopping experience
            for everyone.
          </p>

          <button onClick={() => window.scrollTo({
            top: 0,
            behavior: "smooth"
          })}>
            Back to Top
          </button>

        </div>

      </section>

      {/* MISSION AND VISION */}
      <section className="about-mission">

        <div className="mission-card">
          <div>🎯</div>
          <h2>Our Mission</h2>
          <p>
            To make grocery shopping convenient and
            accessible by offering quality products
            at affordable prices.
          </p>
        </div>

        <div className="mission-card">
          <div>🌟</div>
          <h2>Our Vision</h2>
          <p>
            To create a simple, reliable and enjoyable
            online shopping experience for every customer.
          </p>
        </div>

      </section>

      {/* WHY CHOOSE US */}
      <section className="about-why">

        <h2>Why Choose Zepto?</h2>

        <p className="about-subtitle">
          We make your everyday shopping easier.
        </p>

        <div className="about-features">

          <div className="feature-card">
            <span>⚡</span>
            <h3>Fast Delivery</h3>
            <p>
              Convenient grocery delivery to your doorstep.
            </p>
          </div>

          <div className="feature-card">
            <span>🥬</span>
            <h3>Fresh Products</h3>
            <p>
              Fresh vegetables, fruits and quality groceries.
            </p>
          </div>

          <div className="feature-card">
            <span>💰</span>
            <h3>Best Prices</h3>
            <p>
              Affordable shopping options for every budget.
            </p>
          </div>

          <div className="feature-card">
            <span>❤️</span>
            <h3>Customer Care</h3>
            <p>
              Customer satisfaction is our priority.
            </p>
          </div>

        </div>

      </section>

      {/* CONTACT SECTION */}
      <section className="about-contact">

        <h2>Get In Touch</h2>

        <p>
          Have questions or suggestions? We would love
          to hear from you!
        </p>

        <div className="contact-details">

          <div>
            📧
            <h3>Email Us</h3>
            <p>support@zepto.example</p>
          </div>

          <div>
            📞
            <h3>Call Us</h3>
            <p>+91 98765 43210</p>
          </div>

          <div>
            📍
            <h3>Our Location</h3>
            <p>Hyderabad, India</p>
          </div>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="about-footer">

        <h2>zepto<span>.</span></h2>

        <p>
          Your everyday groceries, delivered with love ❤️
        </p>

        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/veg">Veg</Link>
          <Link to="/nonveg">Non-Veg</Link>
          <Link to="/aboutus">About Us</Link>
        </div>

        <p>© 2026 Zepto Grocery Store. All rights reserved.</p>

      </footer>

    </div>
  );
}

export default Aboutus;
