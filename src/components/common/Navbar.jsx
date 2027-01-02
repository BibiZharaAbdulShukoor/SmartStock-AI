import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import logo from "../../assets/images/SmartStock-AI-Logo.png";
import ThemeSwitcher from "../ThemeSwitcher";

const BRANDING_STORAGE_KEY = "smartstock_dashboard_branding";

function Navbar() {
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
        console.error("Failed to load navbar branding:", error);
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

  return (
    <header className="sticky top-0 z-[9999] w-full border-b border-[var(--border)] bg-[var(--surface)] shadow-md transition-colors duration-300">
      <nav className="flex h-[72px] w-full items-center justify-between px-6 sm:px-10 lg:px-[5.55%]">
        {/* Dynamic Logo */}
        <Link to="/" className="flex shrink-0 items-center">
          <img
            src={dashboardLogo}
            alt={`${dashboardName} Logo`}
            className="h-[65px] w-[100px] shrink-0 object-contain"
          />
        </Link>

        {/* Navbar Actions */}
        <div className="flex shrink-0 items-center gap-3">
          <ThemeSwitcher />

          <Link
            to="/login"
            className="flex h-[38px] w-[85px] shrink-0 items-center justify-center rounded-[10px] border border-[var(--primary)] text-[14px] font-medium text-[var(--heading)] transition-all duration-300 hover:bg-[var(--primary)] hover:text-white"
          >
            Login
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
