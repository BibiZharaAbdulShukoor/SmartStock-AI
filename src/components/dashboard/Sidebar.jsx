import { useEffect, useState } from "react";

import {
  LayoutDashboard,
  Shirt,
  Boxes,
  Tags,
  Users,
  UserRound,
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

// =====================================
// STORAGE KEY
// =====================================

const BRANDING_STORAGE_KEY = "smartstock_dashboard_branding";

// =====================================
// MENU ITEMS
// =====================================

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
    const rawUser =
      sessionStorage.getItem("smartstock_current_user") ||
      localStorage.getItem("smartstock_current_user");

    if (!rawUser) {
      return "/";
    }

    const currentUser = JSON.parse(rawUser);

    const role = String(currentUser.role || "").toLowerCase();
    const status = String(currentUser.status || "").toLowerCase();

    if ((!currentUser.id && !currentUser.uid) || status !== "active") {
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
    console.error("Sidebar branding loading error:", error);

    return {
      dashboardName: "SmartStock AI",
      dashboardLogo: "",
    };
  }
}

// =====================================
// SIDEBAR COMPONENT
// =====================================

function Sidebar({ isOpen, onClose }) {
  const location = useLocation();
  const navigate = useNavigate();

  // =====================================
  // BRANDING STATE
  // =====================================

  const [branding, setBranding] = useState(getSavedBranding);

  // =====================================
  // SUBMENU STATES
  // =====================================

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

  // =====================================
  // LISTEN FOR BRANDING UPDATES
  // =====================================

  useEffect(() => {
    const updateBranding = () => {
      setBranding(getSavedBranding());
    };

    window.addEventListener("smartstock-branding-updated", updateBranding);

    // Also listen for changes from other browser tabs
    window.addEventListener("storage", updateBranding);

    return () => {
      window.removeEventListener("smartstock-branding-updated", updateBranding);

      window.removeEventListener("storage", updateBranding);
    };
  }, []);

  // =====================================
  // RENDER
  // =====================================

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
        className={`
          fixed inset-y-0 left-0 z-50
          flex h-screen w-[145px] flex-col
          overflow-hidden overscroll-contain
          rounded-r-[38px] border-r
          transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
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
            to={logoDestination}
            onClick={onClose}
            aria-label="Go to Dashboard"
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
            {menuItems.map((item) => {
              const Icon = item.icon;

              if (item.children) {
                const isActive = location.pathname.startsWith(item.path);

                const isExpanded =
                  item.title === "Dresses"
                    ? dressesOpen
                    : item.title === "Inventory"
                      ? inventoryOpen
                      : item.title === "Categories"
                        ? categoriesOpen
                        : customersOpen;

                const setExpanded =
                  item.title === "Dresses"
                    ? setDressesOpen
                    : item.title === "Inventory"
                      ? setInventoryOpen
                      : item.title === "Categories"
                        ? setCategoriesOpen
                        : setCustomersOpen;

                return (
                  <div
                    key={item.path}
                    className="flex w-full flex-col items-center"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setExpanded((prev) => !prev);

                        if (item.title === "Customers" || !isActive) {
                          navigate(item.path);
                        }
                      }}
                      style={{
                        background: isActive
                          ? "var(--light-beige)"
                          : "transparent",

                        color: isActive ? "var(--primary)" : "var(--heading)",

                        boxShadow: isActive ? "var(--shadow)" : "none",
                      }}
                      className="
                        group relative flex min-h-[65px] w-[105px]
                        flex-col items-center justify-center gap-1.5
                        rounded-[20px] px-2 py-2
                        transition-all duration-200
                        hover:bg-[var(--light-beige)]
                      "
                    >
                      <Icon size={22} strokeWidth={1.7} />

                      <span className="text-center text-[11px] font-medium leading-tight">
                        {item.title}
                      </span>

                      <span className="absolute right-2 top-2">
                        {isExpanded ? (
                          <ChevronDown size={12} />
                        ) : (
                          <ChevronRight size={12} />
                        )}
                      </span>
                    </button>

                    {/* Submenu */}

                    {isExpanded && (
                      <div className="ml-2 mt-1 flex w-[105px] flex-col gap-1 border-l-2 border-[var(--border)] pl-2">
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
                              className="
                                flex min-h-[38px] items-center gap-2
                                rounded-lg px-2 text-[10px] font-medium
                                transition-all duration-200
                                hover:bg-[var(--light-beige)]
                              "
                            >
                              <ChildIcon size={14} />

                              <span className="leading-tight">
                                {child.title}
                              </span>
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
                    background: isActive ? "var(--light-beige)" : "transparent",

                    color: isActive ? "var(--primary)" : "var(--heading)",

                    boxShadow: isActive ? "var(--shadow)" : "none",
                  })}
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
                    {item.title}
                  </span>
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
