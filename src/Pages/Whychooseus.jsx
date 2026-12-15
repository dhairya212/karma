
import React from "react";
import { Link } from "react-router-dom";
import "../Css/Whychooseus.css";

function Whychooseus() {

  const reasons = [
    {
      icon: "🤝",
      title: "Transparent & Honest Advice",
      description:
        "We believe in providing clear, honest and transparent financial information."
    },
    {
      icon: "📊",
      title: "Real-Time Data & Insights",
      description:
        "Understand financial markets and explore useful data and financial insights."
    },
    {
      icon: "🎓",
      title: "Beginner to Pro Learning",
      description:
        "Learn financial concepts through easy educational content suitable for different experience levels."
    },
    {
      icon: "⭐",
      title: "Customer Satisfaction",
      description:
        "We focus on building strong customer relationships through responsible service and support."
    }
  ];

  return (
    <div className="why-page">

      {/* HERO SECTION */}

      <section className="why-hero">

        <div className="why-hero-content">

          <span>WHY CHOOSE  Karma Financial Solutions</span>

          <h1>
            Why Choose
            <strong> Us?</strong>
          </h1>

          <p>
            Your financial journey deserves knowledge,
            transparency and reliable information.
            Discover what makes  Karma Financial Solutions
            a valuable destination for financial awareness.
          </p>

          <Link to="/contact" className="why-main-btn">
            Contact Us →
          </Link>

        </div>

       <div className="why-right">
  
<div className="why-right">
  <div className="why-icon-circle">
    <div className="why-main-icon">📈</div>

    <div className="why-floating-icon why-icon-one">
      💰
    </div>

    <div className="why-floating-icon why-icon-two">
      💹
    </div>

    <div className="why-floating-icon why-icon-three">
      🏦
    </div>
  </div>
</div>

</div>
      </section>

      {/* REASONS SECTION */}

      <section className="why-reasons">

        <div className="why-heading">

          <span>OUR ADVANTAGES</span>

          <h2>Why People Choose Us</h2>

          <p>
            We focus on making financial information
            easier to understand and accessible.
          </p>

        </div>

        <div className="why-grid">

          {reasons.map((reason, index) => (

            <div className="why-card" key={index}>

              <div className="why-card-icon">
                {reason.icon}
              </div>

              <h3>{reason.title}</h3>

              <p>{reason.description}</p>

            </div>

          ))}

        </div>

      </section>

      {/* IMAGE AND INFORMATION SECTION */}

      <section className="why-information">

       <div className="why-commitment-icon">
    📚
  </div>


        <div className="why-info-content">

          <span>OUR COMMITMENT</span>

          <h2>
            Making Financial Knowledge Simple
          </h2>

          <p>
            At  Karma Financial Solutions, we believe
            that financial awareness is an important
            step towards making informed decisions.
          </p>

          <ul>
            <li>✓ Transparent financial information</li>
            <li>✓ Educational resources for everyone</li>
            <li>✓ Useful financial insights</li>
            <li>✓ Customer-focused support</li>
          </ul>

          <Link to="/about" className="why-learn-btn">
            Learn More About Us →
          </Link>

        </div>

      </section>

      {/* CTA SECTION */}

      <section className="why-cta">

        <h2>Start Your Financial Learning Journey</h2>

        <p>
          Explore financial knowledge and take
          informed steps towards your future.
        </p>

        <Link to="/contact" className="why-cta-btn">
          Get In Touch →
        </Link>

      </section>

    </div>
  );
}

export default Whychooseus;
