import React, { useState } from "react";
import "../Css/Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: [],
    message: ""
  });

  const [statusMessage, setStatusMessage] = useState("");
  const [statusType, setStatusType] = useState("");

  // WhatsApp Number
  // Country code + number without "+" or spaces
  const WHATSAPP_NUMBER = "919429424019";

  // Handle Normal Input Changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle Phone Number Changes
  const handlePhoneChange = (e) => {
    const value = e.target.value
      .replace(/\D/g, "")
      .slice(0, 10);

    setFormData({
      ...formData,
      phone: value
    });
  };

  // Handle Multiple Service Selection
  const handleServiceChange = (e) => {
    const { value, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      service: checked
        ? [...prev.service, value]
        : prev.service.filter((item) => item !== value)
    }));
  };

  // Handle Form Submit - WhatsApp Only
  const handleSubmit = (e) => {
    e.preventDefault();

    setStatusMessage("");
    setStatusType("");

    // Phone Number Validation
    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      setStatusType("error");
      setStatusMessage(
        "Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9."
      );
      return;
    }

    // Service Validation
    if (formData.service.length === 0) {
      setStatusType("error");
      setStatusMessage(
        "Please select at least one service."
      );
      return;
    }

    // Selected Services
    const selectedServices = formData.service.join(", ");

    // WhatsApp Message
    const whatsappMessage = `
New Contact Form Enquiry

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}

Selected Services:
${selectedServices}

Message:
${formData.message}

Date: ${new Date().toLocaleString("en-IN")}
    `;

    // Encode WhatsApp Message
    const encodedMessage = encodeURIComponent(whatsappMessage);

    // WhatsApp URL
    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

    // Open WhatsApp
    window.open(whatsappURL, "_blank", "noopener,noreferrer");

    // Success Message
    setStatusType("success");
    setStatusMessage(
      "WhatsApp opened successfully! Please click Send in WhatsApp to submit your message."
    );

    // Reset Form
    setFormData({
      name: "",
      email: "",
      phone: "",
      service: [],
      message: ""
    });
  };

  return (
    <div className="contact-container">

      {/* HERO SECTION */}
      <section className="contact-hero">

        <span>GET IN TOUCH</span>

        <h1>Contact Us</h1>

        <p>
          Have questions about financial planning,
          investments or insurance? We are here to help.
        </p>

      </section>

      {/* CONTACT SECTION */}
      <section className="contact-section">

        {/* CONTACT INFORMATION */}
        <div className="contact-info">

          <h2>Let's Connect</h2>

          <p>
            Contact Dharma Fin Solution to learn
            more about our financial services.
          </p>

          <div className="contact-item">
            <div className="contact-icon">📍</div>

            <div>
              <h3>Our Location</h3>
              <p>Vadodara, Gujarat, India</p>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">📧</div>

            <div>
              <h3>Email Address</h3>
              <p>dharmafinsolution@gmail.com</p>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">📞</div>

            <div>
              <h3>Phone Number</h3>
              <p>+91 9429424019, +91 9825098250</p>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">🕒</div>

            <div>
              <h3>Working Hours</h3>
              <p>Monday - Saturday</p>
            </div>
          </div>

        </div>

        {/* CONTACT FORM */}
        <div className="contact-form-box">

          <h2>Send Us a Message</h2>

          <p>
            Fill out the form below and we will
            get back to you.
          </p>

          <form onSubmit={handleSubmit}>

            {/* NAME */}
            <label>Your Name</label>

            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            {/* EMAIL */}
            <label>Email Address</label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            {/* PHONE */}
            <label>Phone Number</label>

            <input
              type="tel"
              name="phone"
              placeholder="Enter 10 digit phone number"
              value={formData.phone}
              onChange={handlePhoneChange}
              minLength={10}
              maxLength={10}
              pattern="[6-9][0-9]{9}"
              inputMode="numeric"
              title="Please enter a valid 10-digit Indian mobile number"
              required
            />

            <small className="phone-counter">
              {formData.phone.length}/10 digits
            </small>

            {/* MULTIPLE SERVICE CHECKBOXES */}
            <label>Select Services</label>

            <div className="service-checkbox-group">

              {[
                "Financial Planning",
                "Investment Advisory",
                "Insurance Coverage",
                "Mutual Funds"
              ].map((service) => (

                <label
                  className="service-checkbox"
                  key={service}
                >

                  <input
                    type="checkbox"
                    value={service}
                    checked={formData.service.includes(service)}
                    onChange={handleServiceChange}
                  />

                  <span>{service}</span>

                </label>

              ))}

            </div>

            <small className="service-counter">
              {formData.service.length} service(s) selected
            </small>

            {/* MESSAGE */}
            <label>Your Message</label>

            <textarea
              name="message"
              placeholder="Write your message here..."
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            />

            {/* STATUS MESSAGE */}
            {statusMessage && (
              <div className={`contact-status ${statusType}`}>
                {statusMessage}
              </div>
            )}

            {/* SEND BUTTON */}
            <button type="submit">
              Send Message via WhatsApp →
            </button>

          </form>

        </div>

      </section>

    </div>
  );
}

export default Contact;