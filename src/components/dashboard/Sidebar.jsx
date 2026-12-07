import {
  LayoutDashboard,
  Shirt,
  Boxes,
  Tags,
  Users,
  CalendarDays,
  ShoppingCart,
  ChartNoAxesColumnIncreasing,
  Sparkles,
  UserCog,
  Settings,
  X,
} from "lucide-react";

import { NavLink } from "react-router-dom";

import logo from "../../assets/images/SmartStock-AI-Logo.png";

import dressImage from "../../assets/images/img8.jpeg";

const menuItems = [
  {
    title: "Dashboard",
    path: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Dresses",
    path: "/admin/dresses",
    icon: Shirt,
  },
  {
    title: "Inventory",
    path: "/admin/inventory",
    icon: Boxes,
  },
  {
    title: "Categories",
    path: "/admin/categories",
    icon: Tags,
  },
  {
    title: "Customers",
    path: "/admin/customers",
    icon: Users,
  },
  {
    title: "Rentals",
    path: "/admin/rentals",
    icon: CalendarDays,
  },
  {
    title: "Orders",
    path: "/admin/orders",
    icon: ShoppingCart,
  },
  {
    title: "Reports",
    path: "/admin/reports",
    icon: ChartNoAxesColumnIncreasing,
  },
  {
    title: "AI Assistant",
    path: "/admin/ai-assistant",
    icon: Sparkles,
  },
  {
    title: "Staff",
    path: "/admin/staff",
    icon: UserCog,
  },
  {
    title: "Settings",
    path: "/admin/settings",
    icon: Settings,
  },
];

function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-50 flex min-h-screen w-[273px] flex-col border-r transition-all duration-300 lg:relative lg:left-auto lg:top-auto lg:min-h-full lg:translate-x-0 lg:self-stretch
          ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
        style={{
          backgroundColor: "var(--sidebar)",
          borderColor: "var(--border)",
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
            className="absolute right-3 top-3 rounded-lg p-2 transition-colors lg:hidden"
            style={{ color: "var(--text-secondary)" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "var(--light-beige)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
            }}
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Menu */}
        <div className="box-border w-full px-3 py-3">
          <nav className="flex flex-col gap-2">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  style={({ isActive }) => ({
                    background: isActive
                      ? "var(--gold-gradient)"
                      : "transparent",
                    color: isActive ? "#ffffff" : "var(--heading)",
                    boxShadow: isActive ? "var(--shadow)" : "none",
                  })}
                  onMouseEnter={(e) => {
                    if (!e.currentTarget.classList.contains("active")) {
                      const isActive =
                        e.currentTarget.getAttribute("aria-current") === "page";

                      if (!isActive) {
                        e.currentTarget.style.backgroundColor =
                          "var(--light-beige)";
                        e.currentTarget.style.color = "var(--primary)";
                      }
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
                  className="mx-2 flex min-h-[46px] w-[calc(100%-16px)] box-border items-center gap-4 rounded-xl px-4 transition-all duration-200"
                >
                  <Icon size={22} strokeWidth={1.7} className="shrink-0" />

                  <span className="text-[15px] font-medium">{item.title}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Bottom Image */}
        <div className="mt-auto shrink-0 px-[26px] pb-5 pt-5">
          <div className="relative h-[300px] w-[220px] overflow-hidden rounded-xl">
            <img
              src={dressImage}
              alt="Elegant Dress Collection"
              className="h-full w-full object-cover object-top"
            />

            {/* Image Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

            {/* Image Text */}
            <div className="absolute bottom-6 left-0 w-full text-center">
              <h3 className="font-serif text-2xl italic leading-tight text-[#F3E9D9]">
                Elegance
                <br />
                in Every Detail
              </h3>

              <div className="mx-auto mt-3 flex w-12 items-center">
                <span className="h-[2px] flex-1 bg-[#F3E9D9]" />
                <span className="mx-1 h-1 w-1 rounded-full bg-[#F3E9D9]" />
                <span className="h-[2px] flex-1 bg-[#F3E9D9]" />
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
