import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase/firebase";

import {
  LayoutDashboard,
  ClipboardList,
  ShoppingBag,
  CalendarDays,
  Users,
  Bell,
  ChartNoAxesCombined,
  UserRound,
  Settings,
  LogOut,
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
  const nav = useNavigate();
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
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-[273px] flex-col overflow-y-auto overscroll-contain border-r transition-transform duration-300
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
        {/* Logo */}
        <div className="relative flex h-[175px] shrink-0 items-center justify-center px-5">
          <img
            src={logo}
            alt="SmartStock AI"
            className="w-[175px] object-contain"
          />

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

        {/* Navigation Menu */}
        <div className="box-border w-full shrink-0 px-3 py-3">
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

        {/* Bottom Menu */}
        <div className="mt-auto shrink-0 space-y-1 border-t border-[var(--border)] px-3 pb-4 pt-4">
          {/* My Profile */}
          <NavLink
            to="/staff/profile"
            end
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
                e.currentTarget.style.backgroundColor = "var(--light-beige)";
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
            className="mx-2 flex min-h-[46px] w-[calc(100%-16px)] items-center gap-4 rounded-xl px-4 transition-all duration-200"
          >
            <UserRound size={22} strokeWidth={1.7} />
            <span className="text-[15px] font-medium">My Profile</span>
          </NavLink>

          {/* Settings */}
          <NavLink
            to="/staff/settings"
            end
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
                e.currentTarget.style.backgroundColor = "var(--light-beige)";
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
            className="mx-2 flex min-h-[46px] w-[calc(100%-16px)] items-center gap-4 rounded-xl px-4 transition-all duration-200"
          >
            <Settings size={22} strokeWidth={1.7} />
            <span className="text-[15px] font-medium">Settings</span>
          </NavLink>

          {/* Logout */}
          <button
            type="button"
            onClick={async () => {
              try {
                await signOut(auth);
                localStorage.removeItem("smartstock_current_user");
                sessionStorage.removeItem("smartstock_current_user");
                nav("/login?logout=staff", { replace: true });
              } catch (error) {
                console.error("Logout failed:", error);
              }
            }}
            className="mx-2 flex min-h-[46px] w-[calc(100%-16px)] items-center gap-4 rounded-xl px-4 text-left transition-all duration-200"
            style={{ color: "#D94B4B" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "rgba(217, 75, 75, 0.08)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
            }}
          >
            <LogOut size={22} strokeWidth={1.7} />
            <span className="text-[15px] font-medium">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
