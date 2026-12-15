import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../Css/Faqs.css";

function Faqs() {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "What is financial planning?",
      answer:
        "Financial planning helps you manage your income, expenses, savings, and investments to achieve your financial goals."
    },
    {
      question: "What services does  Karma Financial Solutions provide?",
      answer:
        "We provide financial planning, investment guidance, insurance-related assistance, and mutual fund information."
    },
    {
      question: "How can I start investing?",
      answer:
        "First, understand your financial goals, investment period, and risk tolerance. You can contact our team to discuss suitable options."
    },
    {
      question: "What are mutual funds?",
      answer:
        "Mutual funds collect money from multiple investors and invest it in assets such as stocks and bonds according to the fund's objective."
    },
    {
      question: "Why is insurance important?",
      answer:
        "Insurance can help protect you and your family financially against certain unexpected events, depending on the policy coverage."
    },
    {
      question: "How can I contact your team?",
      answer:
        "You can visit our Contact page and submit the contact form. Our team can then get in touch with you."
    },
    {
      question: "Do I need a financial plan?",
      answer:
        "A financial plan can help you organize your money, prepare for future expenses, and work towards your financial goals."
    },
    {
      question: "Where can I get more information?",
      answer:
        "Visit our Services and Blogs pages to learn more about financial planning, investments, insurance, and savings."
    }
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="faqs-container">

      {/* Hero Section */}
      <section className="faqs-hero">
        <h1>Frequently Asked Questions</h1>
        <p>
          Find answers to common questions about our
          financial services.
        </p>
      </section>

      {/* FAQ Section */}
      <section className="faqs-section">
        <div className="faqs-heading">
          <h2>How Can We Help You?</h2>
          <p>
            Here are some answers to questions you may have.
          </p>
        </div>

        <div className="faqs-list">
          {faqs.map((faq, index) => (
            <div className="faq-item" key={index}>

              <button
                className="faq-question"
                onClick={() => toggleFAQ(index)}
                aria-expanded={activeIndex === index}
              >
                <span>{faq.question}</span>

                <span className="faq-icon">
                  {activeIndex === index ? "−" : "+"}
                </span>
              </button>

              {activeIndex === index && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}

            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="faqs-contact">
        <h2>Still Have Questions?</h2>
        <p>
          Our team is ready to help you with your questions.
        </p>

        <Link to="/contact" className="faqs-btn">
          Contact Us
        </Link>
      </section>

    </div>
  );
}

export default Faqs;