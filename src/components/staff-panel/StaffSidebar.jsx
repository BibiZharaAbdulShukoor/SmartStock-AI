import { NavLink, useLocation, Link } from "react-router-dom";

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

export default function StaffSidebar({ open = false, onClose = () => {} }) {
  const location = useLocation();

  return (
    <>
      {/* Mobile Overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-[273px] flex-col overflow-hidden overscroll-contain border-r transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
        style={{
          backgroundColor:
            "color-mix(in srgb, var(--surface) 72%, transparent)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderColor: "var(--border)",
          boxShadow: "var(--shadow)",
        }}
      >
        {/* Fixed Logo */}
        <div className="relative flex h-[175px] shrink-0 items-center justify-center px-5">
          <Link
            to="/"
            onClick={onClose}
            aria-label="Go to Landing Page"
            className="flex items-center justify-center"
          >
            <img
              src={logo}
              alt="SmartStock AI"
              className="w-[175px] cursor-pointer object-contain"
            />
          </Link>

          {/* Mobile Close Button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3 top-3 rounded-lg p-2 transition-colors hover:bg-[var(--light-beige)] lg:hidden"
            style={{ color: "var(--text-secondary)" }}
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Navigation Menu */}
        <div className="box-border w-full min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-3">
          <nav className="flex flex-col gap-2">
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to !== "/staff/rentals"}
                onClick={onClose}
                style={({ isActive }) => ({
                  background: isActive ? "var(--gold-gradient)" : "transparent",
                  color: isActive ? "#ffffff" : "var(--heading)",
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
                className="mx-2 flex min-h-[46px] w-[calc(100%-16px)] shrink-0 items-center gap-4 rounded-xl px-4 transition-all duration-200"
              >
                <Icon size={22} strokeWidth={1.7} className="shrink-0" />

                <span className="text-[15px] font-medium">{label}</span>
              </NavLink>
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
}
