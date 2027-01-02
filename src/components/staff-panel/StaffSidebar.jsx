import { useEffect, useState } from "react";

import { NavLink, Link } from "react-router-dom";

import {
  LayoutDashboard,
  ClipboardList,
  ShoppingBag,
  CalendarDays,
  Users,
  Bell,
  ChartNoAxesCombined,
  X,
  Shirt,
} from "lucide-react";

import logo from "../../assets/images/SmartStock-AI-Logo.png";

// =====================================
// BRANDING STORAGE KEY
// =====================================

const BRANDING_STORAGE_KEY = "smartstock_dashboard_branding";

// =====================================
// GET SAVED BRANDING
// =====================================

function getSavedBranding() {
  try {
    const saved = localStorage.getItem(BRANDING_STORAGE_KEY);

    if (!saved) {
      return {
        dashboardName: "SmartStock AI",
        dashboardLogo: "",
      };
    }

    const parsed = JSON.parse(saved);

    return {
      dashboardName: parsed.dashboardName?.trim() || "SmartStock AI",

      dashboardLogo: parsed.dashboardLogo || "",
    };
  } catch (error) {
    console.error("Staff sidebar branding error:", error);

    return {
      dashboardName: "SmartStock AI",
      dashboardLogo: "",
    };
  }
}

// =====================================
// STAFF MENU LINKS
// =====================================

const links = [
  {
    to: "/staff/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    to: "/staff/dresses-catalog",
    label: "Dresses Catalog",
    icon: Shirt,
  },
  {
    to: "/staff/tasks",
    label: "My Tasks",
    icon: ClipboardList,
  },
  {
    to: "/staff/orders",
    label: "My Orders",
    icon: ShoppingBag,
  },
  {
    to: "/staff/rentals",
    label: "My Rentals",
    icon: CalendarDays,
  },
  {
    to: "/staff/customers",
    label: "Customers",
    icon: Users,
  },
  {
    to: "/staff/notifications",
    label: "Notifications",
    icon: Bell,
  },
  {
    to: "/staff/performance",
    label: "My Performance",
    icon: ChartNoAxesCombined,
  },
];

// =====================================
// STAFF SIDEBAR
// =====================================

export default function StaffSidebar({ open = false, onClose = () => {} }) {
  // Branding state
  const [branding, setBranding] = useState(getSavedBranding);

  // =====================================
  // LISTEN FOR BRANDING UPDATES
  // =====================================

  useEffect(() => {
    const updateBranding = () => {
      setBranding(getSavedBranding());
    };

    window.addEventListener("smartstock-branding-updated", updateBranding);

    window.addEventListener("storage", updateBranding);

    return () => {
      window.removeEventListener("smartstock-branding-updated", updateBranding);

      window.removeEventListener("storage", updateBranding);
    };
  }, []);

  return (
    <>
      {/* =====================================
          MOBILE OVERLAY
      ===================================== */}

      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* =====================================
          SIDEBAR
      ===================================== */}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50
          flex h-screen w-[145px] flex-col
          overflow-hidden overscroll-contain
          rounded-r-[38px] border-r
          transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
        style={{
          backgroundColor: "var(--sidebar)",
          borderColor: "var(--border)",
          boxShadow: "var(--shadow)",
        }}
      >
        {/* =====================================
            LOGO AND DASHBOARD NAME
        ===================================== */}

        <div className="relative flex min-h-[105px] shrink-0 flex-col items-center justify-center gap-1 px-3">
          <Link
            to="/"
            onClick={onClose}
            aria-label="Go to Landing Page"
            className="flex w-full flex-col items-center justify-center gap-1"
          >
            <img
              src={branding.dashboardLogo || logo}
              alt={branding.dashboardName}
              className="max-h-[65px] w-[112px] cursor-pointer object-contain"
              onError={(e) => {
                e.currentTarget.src = logo;
              }}
            />

            {branding.dashboardName !== "SmartStock AI" && (
              <span
                className="max-w-full truncate text-center text-[10px] font-semibold"
                style={{ color: "var(--heading)" }}
                title={branding.dashboardName}
              >
                {branding.dashboardName}
              </span>
            )}
          </Link>

          {/* Mobile Close Button */}

          <button
            type="button"
            onClick={onClose}
            className="absolute right-2 top-2 rounded-lg p-1.5 transition-colors hover:bg-[var(--light-beige)] lg:hidden"
            style={{ color: "var(--text-secondary)" }}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        {/* =====================================
            NAVIGATION MENU
        ===================================== */}

        <div className="box-border min-h-0 w-full flex-1 overflow-y-auto overscroll-contain px-2 pb-5 pt-2">
          <nav className="flex flex-col items-center gap-2">
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to !== "/staff/rentals"}
                onClick={onClose}
                style={({ isActive }) => ({
                  background: isActive ? "var(--light-beige)" : "transparent",

                  color: isActive ? "var(--primary)" : "var(--heading)",

                  boxShadow: isActive ? "var(--shadow)" : "none",
                })}
                onMouseEnter={(e) => {
                  const isActive =
                    e.currentTarget.getAttribute("aria-current") === "page";

                  if (!isActive) {
                    e.currentTarget.style.backgroundColor =
                      "var(--light-beige)";

                    e.currentTarget.style.color = "var(--primary)";
                  }
                }}
                onMouseLeave={(e) => {
                  const isActive =
                    e.currentTarget.getAttribute("aria-current") === "page";

                  if (!isActive) {
                    e.currentTarget.style.backgroundColor = "transparent";

                    e.currentTarget.style.color = "var(--heading)";
                  }
                }}
                className="
                  group flex min-h-[65px] w-[105px] shrink-0
                  flex-col items-center justify-center gap-1.5
                  rounded-[20px] px-2 py-2
                  transition-all duration-200
                  hover:bg-[var(--light-beige)]
                "
              >
                <Icon
                  size={22}
                  strokeWidth={1.7}
                  className="shrink-0 transition-transform duration-200 group-hover:scale-105"
                />

                <span className="text-center text-[11px] font-medium leading-tight">
                  {label}
                </span>
              </NavLink>
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
}
