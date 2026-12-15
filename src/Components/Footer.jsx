
import React from "react";
import { Link } from "react-router-dom";

import {
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaLinkedin,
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
            Karma <span>Financial Solutions</span>
          </h2>

          <p>
            At Karma Financial Solutions, we deliver insightful market research and strategic financial guidance to help you make confident, data-driven decisions.

We follow strict regulatory standards and prioritize transparency, integrity, and personalized service—so you always receive the support you can trust.
          </p>

          {/* Social Media - Original Brand Colors */}
          <div className="footer-social">

            {/* Facebook */}
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="facebook"
            >
              <FaFacebook />
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="instagram"
            >
              <FaInstagram />
            </a>

            {/* YouTube */}
            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="youtube"
            >
              <FaYoutube />
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="linkedin"
            >
              <FaLinkedin />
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

            {/* EMI Calculator */}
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
            156, 1st Floor, C tower, K10 Atlantis,
            Near Genda Circle, opp. Honest Restaurant,
            Vadodara, Gujarat 390007
          </p>

          <p>
            <FaPhoneAlt className="footer-icon" />
            +91 81600 72383
          </p>

          <p>
            <FaEnvelope className="footer-icon" />
            info@karmafinancial.in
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
    © {new Date().getFullYear()} Karma Financial Solutions |
    Made with 🫶🏻 by{" "}
    <a
      href="https://techstrota.com/"
      target="_blank"
      rel="noreferrer"
      className="techstrota-link"
    >
      Techstrota
    </a>
  </p>
</div>

    </footer>
  );
}

export default Footer;
