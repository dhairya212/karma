import React from "react";
import { Link } from "react-router-dom";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaArrowRight,
  FaCalculator,
} from "react-icons/fa";

import "../Css/Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Company Information */}
        <div className="footer-box">
          <h2 className="footer-logo">
            Dharma <span>Fin Solution</span>
          </h2>

          <p>
            Your trusted destination for financial
            planning, investment guidance, insurance
            and mutual fund information.
          </p>

          {/* Social Media */}
          <div className="footer-social">
            <a href="https://www.facebook.com/"
              target="_blank" rel="noreferrer"
              aria-label="Facebook">
              <FaFacebookF />
            </a>

            <a href="https://www.instagram.com/"
              target="_blank" rel="noreferrer"
              aria-label="Instagram">
              <FaInstagram />
            </a>

            <a href="https://www.linkedin.com/"
              target="_blank" rel="noreferrer"
              aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-box">
          <h3>Quick Links</h3>

          <ul>
            <li><Link to="/"><FaArrowRight /> Home</Link></li>
            <li><Link to="/about"><FaArrowRight /> About Us</Link></li>
            <li><Link to="/services"><FaArrowRight /> Services</Link></li>
            <li><Link to="/whychooseus"><FaArrowRight /> Why Choose Us</Link></li>
            <li><Link to="/blogs"><FaArrowRight /> Blogs</Link></li>

            {/* EMI Calculator Link */}
            <li>
              <Link to="/emi-calculator">
                <FaCalculator /> EMI Calculator
              </Link>
            </li>

            <li><Link to="/contact"><FaArrowRight /> Contact Us</Link></li>
          </ul>
        </div>

        {/* Our Services */}
        <div className="footer-box">
          <h3>Our Services</h3>

          <ul>
            <li><Link to="/services"><FaArrowRight /> Financial Planning</Link></li>
            <li><Link to="/services"><FaArrowRight /> Investment Advisory</Link></li>
            <li><Link to="/services"><FaArrowRight /> Insurance Coverage</Link></li>
            <li><Link to="/services"><FaArrowRight /> Mutual Funds</Link></li>
          </ul>
        </div>

        {/* Contact Information */}
        <div className="footer-box">
          <h3>Contact Information</h3>

          <p>
            <FaMapMarkerAlt className="footer-icon" />
            India
          </p>

          <p>
            <FaPhoneAlt className="footer-icon" />
            9429424019, 7984384365
          </p>

          <p>
            <FaEnvelope className="footer-icon" />
            info@dharmafin.com
          </p>

          <p>
            <FaClock className="footer-icon" />
            Monday - Saturday
          </p>
        </div>

      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Dharma Fin Solution.
          All Rights Reserved.
        </p>

        <p>Thank you for visiting our website.</p>
      </div>

    </footer>
  );
}

export default Footer;