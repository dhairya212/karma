import React from "react";
import { Link } from "react-router-dom";
import "../Css/About.css";

function About() {

  const values = [
    {
      icon: "🤝",
      title: "Trust",
      description:
        "We believe in building strong relationships through honest and transparent communication."
    },
    {
      icon: "🎯",
      title: "Customer Focus",
      description:
        "We aim to understand customer goals and provide relevant financial information."
    },
    {
      icon: "💡",
      title: "Knowledge",
      description:
        "We make financial concepts easier to understand and help people make informed decisions."
    },
    {
      icon: "📈",
      title: "Growth",
      description:
        "We encourage thoughtful financial planning for a more secure future."
    }
  ];

  const features = [
    "Professional financial guidance",
    "Customer-focused approach",
    "Transparent communication",
    "Solutions based on financial goals",
    "Financial awareness and education",
    "Long-term financial planning"
  ];

  return (
    <div className="about-container">

      {/* ABOUT HERO SECTION */}

      <section className="about-hero">

        <div className="about-hero-content">

          <span>ABOUT OUR COMPANY</span>

          <h1>
            About Karma
            <strong> Financial Solution</strong>
          </h1>

          <p>
            Welcome to  Karma Financial Solutions.
            We are committed to making financial
            planning, investment knowledge,
            insurance and mutual funds easier
            to understand.
          </p>

          <Link to="/contact" className="about-btn">
            Contact Us →
          </Link>

        </div>

        <div className="about-hero-card">

          <div className="about-card-icon">💼</div>

          <h2>Your Financial Journey</h2>

          <p>
            Plan Smartly. Make Informed Decisions.
            Build Your Future.
          </p>

          <div className="about-card-stats">
            <div>
              <h3>01</h3>
              <span>Plan</span>
            </div>

            <div>
              <h3>02</h3>
              <span>Invest</span>
            </div>

            <div>
              <h3>03</h3>
              <span>Grow</span>
            </div>
          </div>

        </div>

      </section>

      {/* COMPANY INTRODUCTION */}

      <section className="about-intro">

        <div className="about-intro-image">
          <div className="intro-icon">📊</div>
          <h2>Smart Financial Planning</h2>
          <p>
            Understand your financial options
            and plan for tomorrow.
          </p>
        </div>

        <div className="about-intro-content">

          <span>WHO WE ARE</span>

          <h2>
            Helping You Understand Your Financial Future
          </h2>

          <p>
             Karma Financial Solutions aims to make
            financial knowledge accessible and
            understandable for everyone.
          </p>

          <p>
            From financial planning and investment
            advisory to insurance coverage and
            mutual funds, we focus on helping
            individuals understand their financial
            options and goals.
          </p>

          <Link to="/services" className="about-link">
            Explore Our Services →
          </Link>

        </div>

      </section>

      {/* MISSION AND VISION */}

      <section className="mission-section">

        <div className="mission-card">

          <div className="mission-icon">🎯</div>

          <h2>Our Mission</h2>

          <p>
            To make financial knowledge simple,
            accessible and useful so that people
            can make informed financial decisions.
          </p>

        </div>

        <div className="mission-card">

          <div className="mission-icon">🌟</div>

          <h2>Our Vision</h2>

          <p>
            To encourage financial awareness,
            responsible planning and a better
            understanding of financial opportunities.
          </p>

        </div>

      </section>

      {/* OUR VALUES */}

      <section className="values-section">

        <div className="about-heading">

          <span>WHAT WE BELIEVE IN</span>

          <h2>Our Core Values</h2>

          <p>
            The principles that guide our approach
            to financial information and customer service.
          </p>

        </div>

        <div className="values-grid">

          {values.map((value, index) => (

            <div className="value-card" key={index}>

              <div className="value-icon">
                {value.icon}
              </div>

              <h3>{value.title}</h3>

              <p>{value.description}</p>

            </div>

          ))}

        </div>

      </section>

      {/* WHY CHOOSE US */}

      <section className="about-why">

        <div className="about-why-content">

          <span>WHY CHOOSE US</span>

          <h2>
            Your Goals Matter to Us
          </h2>

          <p>
            We believe that every financial journey
            starts with knowledge, planning and
            informed decisions.
          </p>

          <ul>

            {features.map((feature, index) => (

              <li key={index}>
                <span>✓</span>
                {feature}
              </li>

            ))}

          </ul>

        </div>

        <div className="about-why-image">
          <div className="why-icon">🏆</div>
          <h2>Plan Today</h2>
          <p>
            Take the first step towards
            understanding your financial future.
          </p>
        </div>

      </section>

      {/* CALL TO ACTION */}

      <section className="about-cta">

        <h2>
          Let's Build a Better Financial Future
        </h2>

        <p>
          Connect with  Karma Financial Solutions
          and explore your financial options.
        </p>

        <Link to="/contact" className="about-cta-btn">
          Get In Touch →
        </Link>

      </section>

    </div>
  );
}

export default About;