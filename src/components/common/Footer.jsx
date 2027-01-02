import { useEffect, useState } from "react";
import logo from "../../assets/images/SmartStock-AI-Logo.png";

const BRANDING_STORAGE_KEY = "smartstock_dashboard_branding";

function Footer() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  // Dynamic Branding
  const [branding, setBranding] = useState({
    dashboardName: "SmartStock AI",
    dashboardLogo: "",
  });

  useEffect(() => {
    const loadBranding = () => {
      try {
        const savedBranding = localStorage.getItem(BRANDING_STORAGE_KEY);

        if (savedBranding) {
          const parsedBranding = JSON.parse(savedBranding);

          setBranding({
            dashboardName:
              parsedBranding.dashboardName?.trim() || "SmartStock AI",
            dashboardLogo: parsedBranding.dashboardLogo || "",
          });
        } else {
          setBranding({
            dashboardName: "SmartStock AI",
            dashboardLogo: "",
          });
        }
      } catch (error) {
        console.error("Failed to load footer branding:", error);
      }
    };

    loadBranding();

    window.addEventListener("smartstock-branding-updated", loadBranding);
    window.addEventListener("storage", loadBranding);

    return () => {
      window.removeEventListener("smartstock-branding-updated", loadBranding);
      window.removeEventListener("storage", loadBranding);
    };
  }, []);

  const dashboardName = branding.dashboardName || "SmartStock AI";
  const dashboardLogo = branding.dashboardLogo || logo;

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

  const columnClass =
    "min-w-0 border-l border-[var(--border)] px-[22px] max-[1100px]:px-[18px] max-[650px]:border-none max-[650px]:p-0";

  const titleClass =
    "mb-[10px] font-serif text-[19px] font-semibold leading-[1.3] text-[var(--heading)] max-[650px]:text-[17px]";

  const listClass = "flex list-none flex-col gap-2 p-0";

  const linkClass =
    "inline-block break-all text-[14px] leading-[1.5] text-[var(--text-secondary)] no-underline transition-colors duration-200 hover:text-[var(--primary)]";

  return (
    <footer className="box-border w-full overflow-hidden border-t border-[var(--border)] bg-[var(--surface)] text-[var(--heading)] transition-colors duration-300 [&_*]:box-border">
      {/* Main Footer */}
      <div className="mx-auto w-full max-w-[1600px] px-[5.5%] py-[18px] pb-4 max-[1100px]:px-[4%] max-[650px]:px-[22px] max-[650px]:py-[30px]">
        <div className="grid w-full grid-cols-[1.35fr_0.85fr_0.95fr_1.15fr_1.25fr] items-stretch gap-0 max-[1100px]:grid-cols-3 max-[1100px]:gap-y-[35px] max-[650px]:grid-cols-2 max-[650px]:gap-x-4 max-[650px]:gap-y-[30px] max-[380px]:grid-cols-1">
          {/* Brand Section */}
          <div
            className={`${columnClass} border-l-0 pl-0 max-[650px]:col-span-2 max-[380px]:col-span-1`}
          >
            <a
              href="#home"
              className="mb-3 flex items-center gap-[10px] text-inherit no-underline"
            >
              <img
                src={dashboardLogo}
                alt={`${dashboardName} Logo`}
                className="block h-auto w-[150px] max-w-full shrink-0 object-contain"
              />
            </a>

            <p className="mb-4 max-w-[240px] break-words text-[14px] leading-[1.8] text-[var(--text-secondary)] max-[650px]:max-w-[300px]">
              Your Dream Dress, Our Priority. Discover elegant wedding and
              evening dresses for your special moments.
            </p>

            {/* Social Media */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full border border-[var(--soft-gold)] text-[var(--heading)] transition duration-200 hover:border-[var(--primary)] hover:bg-[var(--primary)] hover:text-white"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-[17px] w-[17px]"
                  >
                    {social.icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className={`${columnClass} max-[650px]:pl-0`}>
            <h3 className={titleClass}>Quick Links</h3>

            <ul className={listClass}>
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className={linkClass}>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className={columnClass}>
            <h3 className={titleClass}>Our Services</h3>

            <ul className={listClass}>
              {services.map((service) => (
                <li key={service.name}>
                  <a href={service.href} className={linkClass}>
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Support */}
          <div
            className={`${columnClass} max-[1100px]:border-l-0 max-[1100px]:pl-0`}
          >
            <h3 className={titleClass}>Customer Support</h3>

            <ul className={listClass}>
              {/* Phone */}
              <li className="mb-[10px] flex min-w-0 items-start gap-[13px]">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 shrink-0 text-[var(--primary)]"
                  fill="currentColor"
                >
                  <path d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.2c1.1.4 2.3.6 3.6.6a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.3.2 2.5.6 3.6a1 1 0 0 1-.2 1z" />
                </svg>

                <a href="tel:+93701234567" className={linkClass}>
                  +93 70 123 4567
                </a>
              </li>

              {/* Email */}
              <li className="mb-[10px] flex min-w-0 items-start gap-[13px]">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 shrink-0 text-[var(--primary)]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-10 7L2 7" />
                </svg>

                <a href="mailto:info@smartstock.ai" className={linkClass}>
                  info@smartstock.ai
                </a>
              </li>

              {/* Address */}
              <li className="mb-[10px] flex min-w-0 items-start gap-[13px]">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 shrink-0 text-[var(--primary)]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>

                <span className="min-w-0 break-words text-[14px] leading-[1.5] text-[var(--text-secondary)]">
                  Kabul, Afghanistan
                </span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className={`${columnClass} border-r-0 pr-0`}>
            <h3 className={titleClass}>Newsletter</h3>

            <p className="mb-3 text-[14px] leading-[1.7] text-[var(--text-secondary)]">
              Subscribe for the latest updates, new arrivals and special offers.
            </p>

            <form
              onSubmit={handleSubscribe}
              className="flex h-[46px] w-full items-center gap-2 rounded-[30px] border border-[var(--border)] bg-[var(--background)] py-[5px] pl-[13px] pr-[6px] transition-colors duration-200 focus-within:border-[var(--primary)]"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your Email Address"
                className="m-0 h-full w-full min-w-0 flex-1 border-0 bg-transparent p-0 font-sans text-[12px] text-[var(--heading)] shadow-none outline-none placeholder:text-[var(--text-secondary)]"
                required
              />

              <button
                type="submit"
                aria-label="Subscribe"
                className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full bg-[var(--primary)] p-0 text-white transition-colors duration-200 hover:bg-[var(--primary-hover)]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-[17px] w-[17px]"
                >
                  <path d="m22 2-7 20-4-9-9-4Z" />
                  <path d="M22 2 11 13" />
                </svg>
              </button>
            </form>

            {message && (
              <p
                className="mt-[10px] text-[12px] text-[var(--primary)]"
                role="status"
              >
                {message}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="w-full border-t border-[var(--border)]">
        <div className="mx-auto flex min-h-[45px] w-full max-w-[1600px] items-center justify-between gap-5 px-[5.5%] py-[7px] max-[1100px]:px-[4%] max-[650px]:flex-col max-[650px]:gap-4 max-[650px]:px-[15px] max-[650px]:py-5 max-[650px]:text-center">
          <p className="m-0 whitespace-nowrap text-[12px] text-[var(--text-secondary)] max-[650px]:whitespace-normal">
            © 2026 {dashboardName}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 max-[650px]:gap-2">
            <a
              href="#privacy"
              className="whitespace-nowrap text-[12px] text-[var(--text-secondary)] no-underline transition-colors hover:text-[var(--primary)]"
            >
              Privacy Policy
            </a>

            <span className="text-[12px] text-[var(--soft-gold)]">|</span>

            <a
              href="#terms"
              className="whitespace-nowrap text-[12px] text-[var(--text-secondary)] no-underline transition-colors hover:text-[var(--primary)]"
            >
              Terms of Service
            </a>

            <span className="text-[12px] text-[var(--soft-gold)]">|</span>

            <a
              href="#refund"
              className="whitespace-nowrap text-[12px] text-[var(--text-secondary)] no-underline transition-colors hover:text-[var(--primary)]"
            >
              Refund Policy
            </a>
          </div>

          {/* Back to Top */}
          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-[var(--primary)] text-white no-underline transition duration-200 hover:-translate-y-[3px] hover:bg-[var(--primary-hover)]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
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
