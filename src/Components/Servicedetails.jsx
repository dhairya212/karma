
import React from "react";
import { useParams, Link } from "react-router-dom";

import services from "../Data/Servicesdata";
import "../Css/Servicesdetails.css";

function ServiceDetails() {

  const { serviceId } = useParams();

  const service = services.find(
    (item) =>
      item.id.toLowerCase() === serviceId?.toLowerCase()
  );

  if (!service) {
    return (
      <div className="service-not-found">
        <h2>Service Not Found</h2>

        <Link to="/services">
          Back to Services
        </Link>
      </div>
    );
  }

  return (

    <div className="service-details-page">

      {/* HERO SECTION */}

      <section className="service-details-hero">

        <div className="service-details-content">

          <span>OUR SERVICES</span>

          <h1>{service.title}</h1>

          <p>{service.description}</p>

          <Link to="/contact" className="service-contact-btn">
            Contact Us →
          </Link>

        </div>

        <div className="service-details-icon">
          {service.icon}
        </div>

      </section>


      {/* ABOUT SERVICE */}

      <section className="service-information">

        <span>ABOUT THIS SERVICE</span>

        <h2>{service.title}</h2>

        <p>{service.details}</p>

      </section>


      {/* SERVICE FEATURES */}

      <section className="service-features">

        <span>WHAT WE OFFER</span>

        <h2>Our {service.title} Features</h2>

        <div className="service-features-grid">

          {service.features.map((feature, index) => (

            <div className="service-feature-card" key={index}>

              <span className="feature-check">✓</span>

              <h3>{feature}</h3>

            </div>

          ))}

        </div>

      </section>


      {/* CTA SECTION */}

      <section className="service-details-cta">

        <h2>Need More Information?</h2>

        <p>
          Connect with  Karma Financial Solutions to learn
          more about our {service.title} service.
        </p>

        <Link to="/contact">
          Get In Touch →
        </Link>

      </section>


      {/* BACK TO SERVICES */}

      <div className="back-services">

        <Link to="/services">
          ← Back to All Services
        </Link>

      </div>

    </div>

  );
}

export default ServiceDetails;
