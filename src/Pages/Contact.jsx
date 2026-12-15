
import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import "../Css/Contact.css";

function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [statusType, setStatusType] = useState("");

  // EmailJS Configuration
  const SERVICE_ID = "service_qab86ep";
  const TEMPLATE_ID = "template_bc4fe2q";
  const PUBLIC_KEY = "I6kCugVyEOQ74HWjR";

  // Handle Input Changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Send Message to Gmail
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatusMessage("");
    setStatusType("");

    // EmailJS Template Parameters
    const templateParams = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      title: formData.service,
      service: formData.service,
      message: formData.message,
      time: new Date().toLocaleString("en-IN")
    };

    try {
      const response = await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        templateParams,
        PUBLIC_KEY
      );

      if (response.status === 200) {
        setStatusType("success");

        setStatusMessage(
          "Thank you! Your message has been sent successfully."
        );

        // Reset Form
        setFormData({
          name: "",
          email: "",
          phone: "",
          service: "",
          message: ""
        });
      }

    } catch (error) {
      console.error("EmailJS Error:", error);

      setStatusType("error");

      setStatusMessage(
        "Message could not be sent. Please try again later."
      );

    } finally {
      setLoading(false);
    }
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
            Contact  Karma Financial Solutions to learn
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
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            {/* SERVICES DROPDOWN */}

            <label>Select Service</label>

            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              required
            >
              <option value="">Choose a Service</option>

              <option value="Financial Planning">
                Financial Planning
              </option>

              <option value="Investment Advisory">
                Investment Advisory
              </option>

              <option value="Insurance Coverage">
                Insurance Coverage
              </option>

              <option value="Mutual Funds">
                Mutual Funds
              </option>

            </select>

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

            {/* SUCCESS OR ERROR MESSAGE */}

            {statusMessage && (
              <div className={`contact-status ${statusType}`}>
                {statusMessage}
              </div>
            )}

            {/* SEND BUTTON */}

            <button
              type="submit"
              disabled={loading}
            >
              {loading
                ? "Sending Message..."
                : "Send Message →"}
            </button>

          </form>

        </div>

      </section>

    </div>
  );
}

export default Contact;
