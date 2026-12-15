import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../Css/Header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Close mobile navigation
  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="dharma-header">
      <div className="dharma-header-container">

        {/* LOGO */}
        <Link
          to="/"
          className="dharma-logo"
          onClick={closeMenu}
        >
          <img
            src="/logo2222.jpg.webp"
            alt="Dharma Fin Solution Logo"
            className="dharma-logo-img"
          />
        </Link>

        {/* MOBILE MENU TOGGLE */}
        <button
          className={`dharma-menu-toggle ${
            menuOpen ? "active" : ""
          }`}
          type="button"
          aria-label={
            menuOpen
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="dharma-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* NAVIGATION */}
        <nav
          id="dharma-navigation"
          className={`dharma-nav ${
            menuOpen ? "open" : ""
          }`}
        >
          <Link to="/" onClick={closeMenu}>
            Home
          </Link>

          <Link to="/about" onClick={closeMenu}>
            About
          </Link>

          <Link to="/services" onClick={closeMenu}>
            Services
          </Link>

          <Link to="/whychooseus" onClick={closeMenu}>
            Why Choose Us
          </Link>

          <Link to="/blogs" onClick={closeMenu}>
            Blogs
          </Link>

          <Link to="/faqs" onClick={closeMenu}>
            FAQs
          </Link>

          <Link to="/emi-calculator" onClick={closeMenu}>
            EMI Calculator
          </Link>

          {/* MOBILE GET STARTED BUTTON */}
          <Link
            to="/contact"
            className="dharma-header-btn mobile-header-btn"
            onClick={closeMenu}
          >
            Get Started →
          </Link>
        </nav>

        {/* DESKTOP GET STARTED BUTTON */}
        <Link
          to="/contact"
          className="dharma-header-btn desktop-header-btn"
        >
          Get Started →
        </Link>

      </div>
    </header>
  );
}

export default Header;
