
import React from "react";
import { Link } from "react-router-dom";
import "../Css/Services.css";

function Services() {

  const services = [
    {
      id: "financial-planning",
      icon: "📋",
      title: "Financial Planning",
      description:
        "Plan your finances, manage your money and work towards achieving your future financial goals.",
      features: [
        "Financial goal setting",
        "Budget planning",
        "Savings guidance",
        "Future financial planning"
      ]
    },
    {
      id: "investment-advisory",
      icon: "📊",
      title: "Investment Advisory",
      description:
        "Understand different investment options and make informed decisions according to your financial goals.",
      features: [
        "Investment awareness",
        "Risk understanding",
        "Investment options",
        "Long-term planning"
      ]
    },
    {
      id: "insurance-coverage",
      icon: "🛡️",
      title: "Insurance Coverage",
      description:
        "Learn about insurance options that can help protect you and your family against unexpected situations.",
      features: [
        "Life insurance awareness",
        "Health insurance information",
        "Coverage understanding",
        "Insurance guidance"
      ]
    },
    {
      id: "mutual-funds",
      icon: "👥",
      title: "Mutual Funds",
      description:
        "Explore mutual fund concepts and understand how different funds work for long-term financial planning.",
      features: [
        "Mutual fund awareness",
        "SIP information",
        "Fund categories",
        "Investment education"
      ]
    }
  ];

  const benefits = [
    "Customer-focused approach",
    "Easy-to-understand financial information",
    "Transparent communication",
    "Goal-oriented financial awareness",
    "Professional and responsible guidance",
    "Long-term financial planning"
  ];

  return (
    <div className="services-container">

      {/* HERO SECTION */}

      <section className="services-hero">

        <div className="services-hero-content">

          <span>OUR FINANCIAL SERVICES</span>

          <h1>
            Financial Solutions
            <strong> For Your Future</strong>
          </h1>

          <p>
            Explore financial planning, investment
            advisory, insurance coverage and mutual
            fund information with  Karma Financial Solutions.
          </p>

          <Link to="/contact" className="services-hero-btn">
            Contact Us →
          </Link>

        </div>

        <div className="services-hero-card">

          <div className="services-hero-icon">💼</div>

          <h2>Plan Your Financial Future</h2>

          <p>
            Understand your options.
            Make informed decisions.
            Plan for tomorrow.
          </p>

        </div>

      </section>

      {/* SERVICES INTRODUCTION */}

      <section className="services-intro">

        <span>WHAT WE OFFER</span>

        <h2>Our Financial Services</h2>

        <p>
          We aim to make financial concepts easier
          to understand and help you explore options
          that support your financial goals.
        </p>

      </section>

      {/* SERVICES CARDS */}

      <section className="services-list">

        <div className="services-grid">

          {services.map((service) => (

            <div className="services-card" key={service.id}>

              <div className="services-icon">
                {service.icon}
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <h4>What You Can Explore</h4>

              <ul>
                {service.features.map((feature, i) => (
                  <li key={i}>
                    <span>✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* SERVICE BUTTONS */}

              <div className="services-card-buttons">

                <Link
                  to={`/services/${service.id}`}
                  className="services-learn-btn"
                >
                  Learn More →
                </Link>

                <Link
                  to={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="services-enquire-btn"
                >
                  Enquire Now →
                </Link>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* WHY CHOOSE US */}

      <section className="services-benefits">

        <div className="benefits-content">

          <span>WHY  Karma Financial Solutions</span>

          <h2>
            Helping You Make Informed Financial Decisions
          </h2>

          <p>
            We believe financial awareness and
            thoughtful planning can help people
            understand their financial opportunities.
          </p>

          <ul>
            {benefits.map((benefit, index) => (
              <li key={index}>
                <span>✓</span>
                {benefit}
              </li>
            ))}
          </ul>

        </div>

        <div className="benefits-card">

          <div className="benefits-icon">🎯</div>

          <h3>Your Goals Matter</h3>

          <p>
            Start with knowledge, understand your
            financial choices and plan your next step.
          </p>

        </div>

      </section>

      {/* CTA SECTION */}

      <section className="services-cta">

        <h2>Ready to Explore Your Financial Options?</h2>

        <p>
          Connect with  Karma Financial Solutions
          to learn more about our services.
        </p>

        <Link to="/contact" className="services-cta-btn">
          Get In Touch →
        </Link>

      </section>

    </div>
  );
}

export default Services;
