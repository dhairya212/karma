import React, { useState } from "react";
import "../Css/FloatingContact.css";

function FloatingContact() {

  const [showWhatsappOptions, setShowWhatsappOptions] = useState(false);

  const whatsappNumbers = [
    "7984384365",
    "9429424019"
  ];

  // Scroll to top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // Toggle WhatsApp Popup
  const toggleWhatsappOptions = () => {
    setShowWhatsappOptions(!showWhatsappOptions);
  };

  return (
    <div className="floating-contact">

      {/* BACK TO TOP BUTTON */}
      <button
        className="floating-btn back-to-top"
        onClick={scrollToTop}
        title="Back to Top"
        aria-label="Back to Top"
      >
        <svg
          viewBox="0 0 24 24"
          width="32"
          height="32"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 19V5" />
          <path d="M5 12L12 5L19 12" />
        </svg>
      </button>

      {/* WHATSAPP BUTTON */}
      <div className="floating-item">

        <button
          className="floating-btn whatsapp-btn"
          onClick={toggleWhatsappOptions}
          title="WhatsApp Us"
          aria-label="Choose a WhatsApp number"
          aria-expanded={showWhatsappOptions}
        >
          <svg
            viewBox="0 0 24 24"
            width="35"
            height="35"
            fill="currentColor"
          >
            <path d="M20.52 3.48A11.8 11.8 0 0012.07 0
            C5.53 0 .2 5.32.2 11.87c0 2.09.55 4.13
            1.6 5.93L0 24l6.35-1.66a11.87 11.87 0 005.71
            1.46h.01c6.55 0 11.87-5.32 11.87-11.87
            0-3.17-1.23-6.15-3.42-8.45zM12.07 21.8
            a9.9 9.9 0 01-5.05-1.38l-.36-.21-3.77.99
            1.01-3.67-.24-.38a9.88 9.88 0 01-1.52-5.28
            c0-5.48 4.46-9.94 9.95-9.94
            2.65 0 5.14 1.03 7.01 2.91
            a9.88 9.88 0 012.91 7.02
            c0 5.49-4.46 9.94-9.94 9.94zm5.46-7.44
            c-.3-.15-1.77-.87-2.04-.97
            -.27-.1-.47-.15-.67.15
            -.2.3-.77.97-.94 1.17
            -.17.2-.35.22-.65.07
            -.3-.15-1.27-.47-2.42-1.5
            -.89-.79-1.49-1.77-1.66-2.07
            -.17-.3-.02-.46.13-.61
            .13-.13.3-.35.45-.52
            .15-.17.2-.3.3-.5
            .1-.2.05-.37-.02-.52
            -.07-.15-.67-1.62-.92-2.22
            -.24-.58-.49-.5-.67-.51
            -.17-.01-.37-.01-.57-.01
            -.2 0-.52.07-.79.37
            -.27.3-1.04 1.02-1.04 2.49
            0 1.47 1.07 2.89 1.22 3.09
            .15.2 2.1 3.21 5.09 4.5
            .71.31 1.27.49 1.7.63
            .71.23 1.35.2 1.85.12
            .57-.08 1.77-.72 2.02-1.42
            .25-.7.25-1.3.17-1.42
            -.07-.13-.27-.2-.57-.35z" />
          </svg>
        </button>

        {/* WHATSAPP POPUP */}
        {showWhatsappOptions && (
          <div className="contact-options">
            <p>WhatsApp Us</p>

            {whatsappNumbers.map((number) => (
              <a
                key={number}
                href={`https://wa.me/91${number}?text=Hello%20Dharma%20Fin%20Solution`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {number}
              </a>
            ))}
          </div>
        )}

      </div>

    </div>
  );
}

export default FloatingContact;