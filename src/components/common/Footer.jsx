import { useState } from "react";
import logo from "../../assets/images/SmartStock-AI-Logo.png";
function Footer() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      setMessage("Please enter your email address.");
      return;
    }

    setMessage("Thank you for subscribing!");
    setEmail("");
  };

  const socialLinks = [
    {
      name: "Facebook",
      href: "#facebook",
      icon: (
        <path d="M15 8h-3V6c0-.9.6-1 1-1h2V2h-3c-3 0-4 2-4 4v2H6v3h2v9h4v-9h3l1-3z" />
      ),
    },
    {
      name: "Instagram",
      href: "#instagram",
      icon: (
        <>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="18" cy="6" r="1" fill="currentColor" />
        </>
      ),
    },
    {
      name: "YouTube",
      href: "#youtube",
      icon: (
        <>
          <rect x="2" y="5" width="20" height="14" rx="4" />
          <path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none" />
        </>
      ),
    },
    {
      name: "Telegram",
      href: "#telegram",
      icon: <path d="m22 3-7 18-4-8-8-4 19-6ZM11 13l11-10" />,
    },
  ];

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "Dresses", href: "#dresses" },
    { name: "Rentals", href: "#rentals" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  const services = [
    { name: "Dress Sales", href: "#sales" },
    { name: "Dress Rentals", href: "#rentals" },
    { name: "Premium Quality", href: "#quality" },
    { name: "Customer Support", href: "#support" },
  ];

  return (
    <footer className="ss-footer">
      <style>{`

        .ss-footer,
        .ss-footer * {
          box-sizing: border-box;
        }

        .ss-footer {
          width: 100%;
          background: #FBEEE5;
          color: #292521;
          overflow: hidden;
        }

        /* Main Footer Container */

        .ss-footer-main {
          width: 100%;
          max-width: 1600px;
          margin: 0 auto;
         padding: 18px 5.5% 16px;
        }

        /* Five Columns */

        .ss-footer-grid {
          display: grid;
          grid-template-columns:
            1.35fr
            0.85fr
            0.95fr
            1.15fr
            1.25fr;
          gap: 0;
          width: 100%;
          align-items: stretch;
        }

        .ss-footer-column {
          min-width: 0;
          padding: 0 22px;
          border-left: 1px solid #EDE3D0;
        }

        .ss-footer-column:first-child {
          padding-left: 0;
          border-left: none;
        }

        .ss-footer-column:last-child {
          padding-right: 0;
        }

        /* Footer Headings */

        .ss-footer-title {
          margin: 0 0 10px;
          font-family: Georgia, serif;
          font-size: 19px;
          font-weight: 600;
          line-height: 1.3;
          color: #292521;
        }

        /* Brand */

        .ss-footer-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 12px;
          text-decoration: none;
          color: inherit;
        }

        .ss-footer-logo {
          display: block;
          width: 150px;
          max-width: 100%;
          height: auto;
          object-fit: contain;
          flex-shrink: 0;
        }

        .ss-footer-description {
          max-width: 240px;
          margin: 0 0 16px;
          font-size: 14px;
          line-height: 1.8;
          color: #8C8983;
          overflow-wrap: break-word;
        }

        /* Social Icons */

        .ss-footer-socials {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .ss-footer-social {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          flex-shrink: 0;
          border: 1px solid #D6B36A;
          border-radius: 50%;
          color: #292521;
          transition: 0.2s ease;
        }

        .ss-footer-social:hover {
          background: #C5963D;
          color: white;
          border-color: #A97928;
        }

        .ss-footer-social svg {
          width: 17px;
          height: 17px;
        }

        /* Footer Links */

        .ss-footer-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding: 0;
          margin: 0;
          list-style: none;
        }

        .ss-footer-list a {
          display: inline-block;
          font-size: 14px;
          line-height: 1.5;
          color: #8C8983;
          text-decoration: none;
          transition: color 0.2s ease;
          overflow-wrap: anywhere;
        }

        .ss-footer-list a:hover {
          color: #A97928;
        }

        /* Support Information */

        .ss-footer-contact-item {
          display: flex;
          align-items: flex-start;
          gap: 13px;
          margin-bottom: 10px;
          min-width: 0;
        }

        .ss-footer-contact-icon {
          width: 20px;
          height: 20px;
          flex-shrink: 0;
          color: #C5963D;
        }

        .ss-footer-contact-text {
          min-width: 0;
          font-size: 14px;
          line-height: 1.5;
          color: #8C8983;
          overflow-wrap: anywhere;
          text-decoration: none;
        }

        .ss-footer-contact-text:hover {
          color: #A97928;
        }

        /* Newsletter */

        .ss-footer-newsletter-text {
          margin: 0 0 12px;
          font-size: 14px;
          line-height: 1.7;
          color: #8C8983;
        }

        .ss-footer-form {
          display: flex;
          align-items: center;
          width: 100%;
          height: 46px;
          padding: 5px 6px 5px 13px;
          gap: 8px;
          border: 1px solid #EDE3D0;
          border-radius: 30px;
          background: #FFFFFF;
          transition: border-color 0.2s ease;
        }

        .ss-footer-form:focus-within {
          border-color: #C5963D;
        }

        .ss-footer-input {
          flex: 1;
          min-width: 0;
          width: 100%;
          height: 100%;
          padding: 0;
          margin: 0;
          border: none !important;
          outline: none !important;
          background: transparent !important;
          box-shadow: none !important;
          font-family: inherit;
          font-size: 12px;
          color: #292521;
        }

        .ss-footer-input::placeholder {
          color: #8C8983;
          opacity: 1;
        }

        .ss-footer-submit {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          flex-shrink: 0;
          padding: 0;
          border: none;
          border-radius: 50%;
          background: #C5963D;
          color: white;
          cursor: pointer;
          transition: background 0.2s ease;
        }

        .ss-footer-submit:hover {
          background: #A97928;
        }

        .ss-footer-submit svg {
          width: 17px;
          height: 17px;
        }

        .ss-footer-message {
          margin-top: 10px;
          font-size: 12px;
          color: #A97928;
        }

        /* Bottom Footer */

        .ss-footer-bottom {
          width: 100%;
          border-top: 1px solid #EDE3D0;
        }

        .ss-footer-bottom-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          width: 100%;
          max-width: 1600px;
          min-height: 45px;
          margin: 0 auto;
          padding: 7px 5.5%;
        }

        .ss-footer-copyright {
          margin: 0;
          font-size: 12px;
          color: #8C8983;
          white-space: nowrap;
        }

        .ss-footer-bottom-links {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 12px;
        }

        .ss-footer-bottom-links a {
          font-size: 12px;
          color: #8C8983;
          text-decoration: none;
          white-space: nowrap;
          transition: color 0.2s ease;
        }

        .ss-footer-bottom-links a:hover {
          color: #A97928;
        }

        .ss-footer-divider {
          color: #D6B36A;
          font-size: 12px;
        }

        .ss-footer-top {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 42px;
          height: 42px;
          flex-shrink: 0;
          border-radius: 50%;
          background: #C5963D;
          color: white;
          text-decoration: none;
          transition: 0.2s ease;
        }

        .ss-footer-top:hover {
          background: #A97928;
          transform: translateY(-3px);
        }

        .ss-footer-top svg {
          width: 20px;
          height: 20px;
        }

        /* Medium Screens */

        @media (max-width: 1100px) {

          .ss-footer-main {
            padding-left: 4%;
            padding-right: 4%;
          }

          .ss-footer-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            row-gap: 35px;
          }

          .ss-footer-column {
            padding-left: 18px;
            padding-right: 18px;
          }

          .ss-footer-column:nth-child(4) {
            border-left: none;
            padding-left: 0;
          }

          .ss-footer-bottom-inner {
            padding-left: 4%;
            padding-right: 4%;
          }
        }

        /* Mobile Screens */

        @media (max-width: 650px) {

          .ss-footer-main {
            padding: 30px 22px;
          }

          .ss-footer-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 30px 16px;
          }

          .ss-footer-column {
            padding: 0;
            border: none;
          }

          .ss-footer-column:first-child {
            grid-column: 1 / -1;
          }

          .ss-footer-column:nth-child(4) {
            border: none;
          }

          .ss-footer-title {
            font-size: 17px;
          }

          .ss-footer-brand-name {
            font-size: 20px;
          }

          .ss-footer-description {
            max-width: 300px;
          }

          .ss-footer-bottom-inner {
            flex-direction: column;
            gap: 16px;
            padding: 20px 15px;
            text-align: center;
          }

          .ss-footer-copyright {
            white-space: normal;
          }

          .ss-footer-bottom-links {
            gap: 8px;
          }

        }

        /* Very Small Screens */

        @media (max-width: 380px) {

          .ss-footer-grid {
            grid-template-columns: 1fr;
          }

          .ss-footer-column:first-child {
            grid-column: auto;
          }

        }

      `}</style>

      {/* Main Footer */}

      <div className="ss-footer-main">
        <div className="ss-footer-grid">
          {/* Brand Section */}

          <div className="ss-footer-column">
            <a href="#home" className="ss-footer-brand">
              <img
                src={logo}
                alt="SmartStock AI - Bridal & Evening Wear"
                className="ss-footer-logo"
              />
            </a>

            <p className="ss-footer-description">
              Your Dream Dress, Our Priority. Discover elegant wedding and
              evening dresses for your special moments.
            </p>

            {/* Social Media */}

            <div className="ss-footer-socials">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="ss-footer-social"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {social.icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}

          <div className="ss-footer-column">
            <h3 className="ss-footer-title">Quick Links</h3>

            <ul className="ss-footer-list">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href}>{link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}

          <div className="ss-footer-column">
            <h3 className="ss-footer-title">Our Services</h3>

            <ul className="ss-footer-list">
              {services.map((service) => (
                <li key={service.name}>
                  <a href={service.href}>{service.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Support */}

          <div className="ss-footer-column">
            <h3 className="ss-footer-title">Customer Support</h3>

            <ul className="ss-footer-list">
              <li className="ss-footer-contact-item">
                <svg
                  viewBox="0 0 24 24"
                  className="ss-footer-contact-icon"
                  fill="currentColor"
                >
                  <path d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.2c1.1.4 2.3.6 3.6.6a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.3.2 2.5.6 3.6a1 1 0 0 1-.2 1z" />
                </svg>

                <a href="tel:+93701234567" className="ss-footer-contact-text">
                  +93 70 123 4567
                </a>
              </li>

              <li className="ss-footer-contact-item">
                <svg
                  viewBox="0 0 24 24"
                  className="ss-footer-contact-icon"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-10 7L2 7" />
                </svg>

                <a
                  href="mailto:info@smartstock.ai"
                  className="ss-footer-contact-text"
                >
                  info@smartstock.ai
                </a>
              </li>

              <li className="ss-footer-contact-item">
                <svg
                  viewBox="0 0 24 24"
                  className="ss-footer-contact-icon"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>

                <span className="ss-footer-contact-text">
                  Kabul, Afghanistan
                </span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}

          <div className="ss-footer-column">
            <h3 className="ss-footer-title">Newsletter</h3>

            <p className="ss-footer-newsletter-text">
              Subscribe for the latest updates, new arrivals and special offers.
            </p>

            <form onSubmit={handleSubscribe} className="ss-footer-form">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your Email Address"
                className="ss-footer-input"
                required
              />

              <button
                type="submit"
                aria-label="Subscribe"
                className="ss-footer-submit"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m22 2-7 20-4-9-9-4Z" />
                  <path d="M22 2 11 13" />
                </svg>
              </button>
            </form>

            {message && (
              <p className="ss-footer-message" role="status">
                {message}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Footer */}

      <div className="ss-footer-bottom">
        <div className="ss-footer-bottom-inner">
          <p className="ss-footer-copyright">
            © 2026 SmartStock AI. All rights reserved.
          </p>

          <div className="ss-footer-bottom-links">
            <a href="#privacy">Privacy Policy</a>

            <span className="ss-footer-divider">|</span>

            <a href="#terms">Terms of Service</a>

            <span className="ss-footer-divider">|</span>

            <a href="#refund">Refund Policy</a>
          </div>

          <a href="#home" aria-label="Back to top" className="ss-footer-top">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 19V5" />
              <path d="m5 12 7-7 7 7" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
