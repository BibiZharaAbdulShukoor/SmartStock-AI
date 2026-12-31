import { useState } from "react";
import {
  LayoutDashboard,
  Shirt,
  Boxes,
  Tags,
  Users,
  UserRound,
  Archive,
  CalendarDays,
  ShoppingCart,
  ChartNoAxesColumnIncreasing,
  Sparkles,
  UserCog,
  Bell,
  X,
  ChevronDown,
  ChevronRight,
  PackageSearch,
  List,
} from "lucide-react";

import { NavLink, useLocation, useNavigate, Link } from "react-router-dom";

import logo from "../../assets/images/SmartStock-AI-Logo.png";

const menuItems = [
  { title: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
  { title: "Dresses", path: "/admin/dresses", icon: Shirt },
  {
    title: "Inventory",
    path: "/admin/inventory",
    icon: Boxes,
    children: [
      {
        title: "Stock Details",
        path: "/admin/inventory/stock-details",
        icon: PackageSearch,
      },
    ],
  },
  {
    title: "Categories",
    path: "/admin/categories",
    icon: Tags,
    children: [
      {
        title: "Category List",
        path: "/admin/categories/list",
        icon: List,
      },
    ],
  },
  {
    title: "Customers",
    path: "/admin/customers",
    icon: Users,
    children: [
      {
        title: "All Customers",
        path: "/admin/customers/list",
        icon: UserRound,
      },
    ],
  },
  { title: "Rentals", path: "/admin/rentals", icon: CalendarDays },
  { title: "Orders", path: "/admin/orders", icon: ShoppingCart },
  {
    title: "Reports",
    path: "/admin/reports",
    icon: ChartNoAxesColumnIncreasing,
  },
  { title: "AI Assistant", path: "/admin/ai-assistant", icon: Sparkles },
  { title: "Staff", path: "/admin/staff", icon: UserCog },
  { title: "Notifications", path: "/admin/notifications", icon: Bell },
];

// =====================================
// GET LOGGED-IN USER HOME
// =====================================
function getLogoDestination() {
  try {
    const rawUser = sessionStorage.getItem("smartstock_current_user");

    if (!rawUser) {
      return "/";
    }

    const currentUser = JSON.parse(rawUser);

    const role = String(currentUser.role || "").toLowerCase();
    const status = String(currentUser.status || "").toLowerCase();

    if (!currentUser.id || status !== "active") {
      return "/";
    }

    if (role === "admin" || role === "manager") {
      return "/admin/dashboard";
    }

    if (role === "staff") {
      return "/staff/dashboard";
    }

    if (role === "user") {
      return "/user/coming-soon";
    }

    return "/";
  } catch (error) {
    console.error("Sidebar logo redirect error:", error);
    return "/";
  }
}

function Sidebar({ isOpen, onClose }) {
  const location = useLocation();
  const navigate = useNavigate();

  const [dressesOpen, setDressesOpen] = useState(
    location.pathname.startsWith("/admin/dresses"),
  );

  const [inventoryOpen, setInventoryOpen] = useState(
    location.pathname.startsWith("/admin/inventory"),
  );

  const [customersOpen, setCustomersOpen] = useState(
    location.pathname.startsWith("/admin/customers"),
  );

  const [categoriesOpen, setCategoriesOpen] = useState(
    location.pathname.startsWith("/admin/categories"),
  );

  const logoDestination = getLogoDestination();

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-[273px] flex-col overflow-hidden overscroll-contain border-r backdrop-blur-xl transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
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

        {/* Scrollable Menu */}
        <div className="box-border w-full min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-3">
          <nav className="flex flex-col gap-2">
            {menuItems.map((item) => {
              const Icon = item.icon;

              if (item.children) {
                const isActive = location.pathname.startsWith(item.path);

                const isOpen =
                  item.title === "Dresses"
                    ? dressesOpen
                    : item.title === "Inventory"
                      ? inventoryOpen
                      : item.title === "Categories"
                        ? categoriesOpen
                        : customersOpen;

                const setOpen =
                  item.title === "Dresses"
                    ? setDressesOpen
                    : item.title === "Inventory"
                      ? setInventoryOpen
                      : item.title === "Categories"
                        ? setCategoriesOpen
                        : setCustomersOpen;

                return (
                  <div key={item.path}>
                    <button
                      type="button"
                      onClick={() => {
                        setOpen((prev) => !prev);

                        if (item.title === "Customers" || !isActive) {
                          navigate(item.path);
                        }
                      }}
                      style={{
                        background: isActive
                          ? "var(--gold-gradient)"
                          : "transparent",
                        color: isActive ? "#ffffff" : "var(--heading)",
                        boxShadow: isActive ? "var(--shadow)" : "none",
                      }}
                      className="mx-2 flex min-h-[46px] w-[calc(100%-16px)] items-center gap-4 rounded-xl px-4 transition-all duration-200"
                    >
                      <Icon size={22} strokeWidth={1.7} className="shrink-0" />

                      <span className="flex-1 text-left text-[15px] font-medium">
                        {item.title}
                      </span>

                      {isOpen ? (
                        <ChevronDown size={17} />
                      ) : (
                        <ChevronRight size={17} />
                      )}
                    </button>

                    {isOpen && (
                      <div className="ml-7 mt-2 flex flex-col gap-1 border-l-2 border-[var(--border)] pl-3">
                        {item.children.map((child) => {
                          const ChildIcon = child.icon;

                          return (
                            <NavLink
                              key={child.path}
                              to={child.path}
                              end
                              onClick={onClose}
                              style={({ isActive }) => ({
                                background: isActive
                                  ? "var(--light-beige)"
                                  : "transparent",
                                color: isActive
                                  ? "var(--primary)"
                                  : "var(--text-secondary)",
                              })}
                              className="flex min-h-[40px] items-center gap-3 rounded-lg px-3 text-sm font-medium transition-all duration-200"
                            >
                              <ChildIcon size={17} />
                              <span>{child.title}</span>
                            </NavLink>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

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
                    const active =
                      e.currentTarget.getAttribute("aria-current") === "page";

                    if (!active) {
                      e.currentTarget.style.backgroundColor =
                        "var(--light-beige)";
                      e.currentTarget.style.color = "var(--primary)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    const active =
                      e.currentTarget.getAttribute("aria-current") === "page";

                    if (!active) {
                      e.currentTarget.style.backgroundColor = "transparent";
                      e.currentTarget.style.color = "var(--heading)";
                    }
                  }}
                  className="mx-2 box-border flex min-h-[46px] w-[calc(100%-16px)] shrink-0 items-center gap-4 rounded-xl px-4 transition-all duration-200"
                >
                  <Icon size={22} strokeWidth={1.7} className="shrink-0" />
                  <span className="text-[15px] font-medium">{item.title}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
