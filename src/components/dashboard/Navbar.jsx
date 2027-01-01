import { useMemo, useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

import {
  Search,
  Menu,
  ChevronDown,
  User,
  LogOut,
  Package,
  Users,
  CalendarDays,
  ShoppingBag,
  X,
} from "lucide-react";

import { signOut } from "firebase/auth";
import { auth } from "../../firebase/firebase";

import NotificationDropdown from "./NotificationDropdown";
import ThemeSwitcher from "../ThemeSwitcher";

// =====================================
// READ DATA FROM LOCAL STORAGE
// =====================================

const getStorageData = (key) => {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
};

// =====================================
// GET CURRENT USER PROFILE
// =====================================

const getCurrentUser = () => {
  try {
    const user =
      JSON.parse(
        localStorage.getItem("smartstock_current_user") ||
          sessionStorage.getItem("smartstock_current_user") ||
          "{}",
      ) || {};

    const firebaseUser = auth.currentUser;

    return {
      name: user.fullName || user.name || firebaseUser?.displayName || "Admin",
      email: user.email || firebaseUser?.email || "",
      photoURL: user.photoURL || user.photoUrl || firebaseUser?.photoURL || "",
      role: user.role || "admin",
    };
  } catch {
    return {
      name: auth.currentUser?.displayName || "Admin",
      email: auth.currentUser?.email || "",
      photoURL: auth.currentUser?.photoURL || "",
      role: "admin",
    };
  }
};

// =====================================
// GLOBAL SEARCH DATA
// =====================================

const getSearchData = () => {
  const dresses = getStorageData("smartstock_dresses");
  const customers = getStorageData("smartstock_customers");
  const rentals = getStorageData("smartstock_rentals");
  const orders = getStorageData("smartstock_orders");

  return [
    ...dresses.map((item) => ({
      id: item.id,
      title: item.name || item.dressName || item.title || "Unnamed Dress",
      subtitle: `Dress • ${item.category || "Inventory"}`,
      icon: Package,
      path: "/admin/dresses",
      searchText: Object.values(item).join(" "),
    })),

    ...customers.map((item) => ({
      id: item.id,
      title: item.name || item.fullName || "Unnamed Customer",
      subtitle: `Customer • ${item.email || item.phone || ""}`,
      icon: Users,
      path: "/admin/customers",
      searchText: Object.values(item).join(" "),
    })),

    ...rentals.map((item) => ({
      id: item.id,
      title: item.customer || item.customerName || item.name || "Rental",
      subtitle: `Rental • ${item.dress || item.dressName || item.status || ""}`,
      icon: CalendarDays,
      path: "/admin/rentals",
      searchText: Object.values(item).join(" "),
    })),

    ...orders.map((item) => ({
      id: item.id,
      title: item.customer || item.customerName || item.name || "Order",
      subtitle: `Order • ${item.status || item.orderStatus || ""}`,
      icon: ShoppingBag,
      path: "/admin/orders",
      searchText: Object.values(item).join(" "),
    })),
  ];
};

// =====================================
// NAVBAR
// =====================================

function Navbar({ onMenuClick }) {
  const navigate = useNavigate();

  const [profileOpen, setProfileOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchData, setSearchData] = useState(getSearchData);

  const [currentUser, setCurrentUser] = useState(getCurrentUser);

  // =====================================
  // REFRESH USER PROFILE
  // =====================================

  useEffect(() => {
    const updateUser = () => {
      setCurrentUser(getCurrentUser());
    };

    window.addEventListener("storage", updateUser);
    window.addEventListener("smartstock-staff-updated", updateUser);
    window.addEventListener("smartstock-user-updated", updateUser);

    return () => {
      window.removeEventListener("storage", updateUser);
      window.removeEventListener("smartstock-staff-updated", updateUser);
      window.removeEventListener("smartstock-user-updated", updateUser);
    };
  }, []);

  // =====================================
  // LOGOUT
  // =====================================

  const handleLogout = async () => {
    try {
      await signOut(auth);

      localStorage.removeItem("smartstock_current_user");
      sessionStorage.removeItem("smartstock_current_user");

      setProfileOpen(false);

      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout error:", error);
      alert("Logout failed. Please try again.");
    }
  };

  // =====================================
  // REFRESH SEARCH DATA
  // =====================================

  useEffect(() => {
    const updateSearchData = () => {
      setSearchData(getSearchData());
    };

    window.addEventListener("storage", updateSearchData);
    window.addEventListener("smartstock:data-updated", updateSearchData);

    return () => {
      window.removeEventListener("storage", updateSearchData);
      window.removeEventListener("smartstock:data-updated", updateSearchData);
    };
  }, []);

  // =====================================
  // FILTER SEARCH RESULTS
  // =====================================

  const filteredResults = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    if (!query) return [];

    return searchData
      .filter((item) => {
        const searchableText =
          `${item.title} ${item.subtitle} ${item.searchText}`.toLowerCase();

        return searchableText.includes(query);
      })
      .slice(0, 8);
  }, [searchTerm, searchData]);

  // =====================================
  // OPEN SEARCH RESULT
  // =====================================

  const handleResultClick = (item) => {
    navigate(item.path);
    setSearchTerm("");
    setSearchOpen(false);
  };

  const handleSearchKeyDown = (e) => {
    if (e.key === "Enter" && filteredResults.length > 0) {
      handleResultClick(filteredResults[0]);
    }

    if (e.key === "Escape") {
      setSearchOpen(false);
    }
  };

  const menuItemStyle = {
    color: "var(--text-secondary)",
  };

  const iconBoxStyle = {
    backgroundColor: "var(--light-beige)",
    color: "var(--primary)",
  };

  const userInitial = currentUser.name?.trim()?.charAt(0)?.toUpperCase() || "A";

  return (
    <header
      className="relative z-50 h-[68px] w-full transition-all duration-300"
      style={{
        backgroundColor: "transparent",
        border: "none",
        boxShadow: "none",
        backdropFilter: "none",
        WebkitBackdropFilter: "none",
      }}
    >
      <nav className="flex h-full w-full items-center justify-between gap-4 px-4 sm:px-7 lg:px-9">
        {/* =====================================
            LEFT SIDE - PAGE TITLE
        ===================================== */}

        <div className="flex shrink-0 items-center gap-4">
          {/* Mobile Sidebar Button */}

          <button
            type="button"
            onClick={onMenuClick}
            className="flex h-10 w-10 items-center justify-center rounded-xl transition-colors lg:hidden"
            style={{ color: "var(--text-secondary)" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "var(--light-beige)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
            }}
            aria-label="Open menu"
          >
            <Menu size={21} />
          </button>

          {/* Page Heading */}

          <div className="hidden sm:block">
            <h1
              className="text-[21px] font-semibold tracking-tight"
              style={{
                color: "var(--heading)",
                fontFamily: "Georgia, serif",
              }}
            >
              Overview
            </h1>
          </div>
        </div>

        {/* =====================================
            CENTER - SEARCH
        ===================================== */}

        <div className="relative hidden flex-1 sm:block sm:max-w-[340px] lg:max-w-[380px]">
          <div
            className="flex h-[42px] w-full items-center gap-3 rounded-xl border px-4 transition-all duration-300"
            style={{
              backgroundColor: "var(--light-beige)",
              borderColor: searchOpen ? "var(--primary)" : "var(--border)",
              boxShadow: searchOpen ? "var(--glow)" : "none",
            }}
          >
            <Search
              size={18}
              strokeWidth={1.7}
              className="shrink-0"
              style={{ color: "var(--text-secondary)" }}
            />

            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setSearchOpen(true);
              }}
              onFocus={() => setSearchOpen(true)}
              onKeyDown={handleSearchKeyDown}
              placeholder="Search products, orders..."
              className="h-full w-full min-w-0 bg-transparent text-left text-[12px] outline-none"
              style={{ color: "var(--heading)" }}
            />

            {searchTerm && (
              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setSearchOpen(false);
                }}
                aria-label="Clear search"
              >
                <X size={15} style={{ color: "var(--text-secondary)" }} />
              </button>
            )}
          </div>

          {/* Search Results */}

          {searchOpen && searchTerm.trim() && (
            <div
              className="absolute left-0 top-full z-[100] mt-3 w-full overflow-hidden rounded-2xl border backdrop-blur-xl"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border)",
                boxShadow: "var(--shadow)",
              }}
            >
              <div
                className="border-b px-4 py-3 text-[10px] font-semibold tracking-widest"
                style={{
                  color: "var(--text-secondary)",
                  borderColor: "var(--border)",
                }}
              >
                SEARCH RESULTS
              </div>

              {filteredResults.length > 0 ? (
                <div className="max-h-[320px] overflow-y-auto p-2">
                  {filteredResults.map((item, index) => {
                    const Icon = item.icon;

                    return (
                      <button
                        key={`${item.path}-${item.id || index}`}
                        type="button"
                        onClick={() => handleResultClick(item)}
                        className="flex w-full items-center gap-3 rounded-xl p-3 text-left transition-colors"
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor =
                            "var(--light-beige)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = "transparent";
                        }}
                      >
                        <span
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                          style={iconBoxStyle}
                        >
                          <Icon size={17} />
                        </span>

                        <span className="min-w-0 flex-1">
                          <span
                            className="block truncate text-xs font-semibold"
                            style={{ color: "var(--heading)" }}
                          >
                            {item.title}
                          </span>

                          <span
                            className="mt-1 block truncate text-[10px]"
                            style={{ color: "var(--text-secondary)" }}
                          >
                            {item.subtitle}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="px-4 py-8 text-center">
                  <Search
                    size={23}
                    className="mx-auto mb-2"
                    style={{ color: "var(--text-secondary)" }}
                  />

                  <p
                    className="text-xs font-medium"
                    style={{ color: "var(--heading)" }}
                  >
                    No results found
                  </p>

                  <p
                    className="mt-1 text-[10px]"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Try searching with another name.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* =====================================
            RIGHT SIDE - ACTIONS
        ===================================== */}

        <div className="flex shrink-0 items-center gap-2 sm:gap-3 lg:gap-4">
          {/* Mobile Search */}

          <button
            type="button"
            onClick={() => {
              setSearchOpen(!searchOpen);
              setSearchTerm("");
            }}
            className="flex h-9 w-9 items-center justify-center rounded-xl transition-colors sm:hidden"
            style={{ color: "var(--text-secondary)" }}
            aria-label="Search"
          >
            <Search size={19} />
          </button>

          {/* Theme Switcher */}

          <div className="flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300">
            <ThemeSwitcher />
          </div>

          {/* Notifications */}

          <div className="flex h-10 w-10 items-center justify-center rounded-full">
            <NotificationDropdown />
          </div>

          {/* Divider */}

          <div
            className="hidden h-8 w-px sm:block"
            style={{ backgroundColor: "var(--border)" }}
          />

          {/* =====================================
              PROFILE
          ===================================== */}

          <div className="relative">
            <button
              type="button"
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-2 rounded-xl p-1.5 transition-all duration-300 sm:gap-3"
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "var(--light-beige)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
              }}
              aria-label="Open profile menu"
            >
              {/* Avatar */}

              <div
                className="flex h-[37px] w-[37px] items-center justify-center overflow-hidden rounded-full border text-sm font-bold"
                style={{
                  backgroundColor: "var(--light-beige)",
                  borderColor: "var(--border)",
                  color: "var(--primary)",
                }}
              >
                {currentUser.photoURL ? (
                  <img
                    src={currentUser.photoURL}
                    alt={currentUser.name}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                ) : (
                  userInitial
                )}
              </div>

              {/* User Name */}

              <span
                className="hidden max-w-[130px] truncate text-[12px] font-medium sm:block"
                style={{ color: "var(--heading)" }}
              >
                {currentUser.name}
              </span>

              <ChevronDown
                size={15}
                className={`hidden transition-transform duration-300 sm:block ${
                  profileOpen ? "rotate-180" : ""
                }`}
                style={{ color: "var(--text-secondary)" }}
              />
            </button>

            {/* =====================================
                PROFILE DROPDOWN
            ===================================== */}

            {profileOpen && (
              <div
                className="absolute right-0 top-full mt-3 w-[260px] overflow-hidden rounded-2xl border backdrop-blur-xl transition-colors duration-300"
                style={{
                  backgroundColor:
                    "color-mix(in srgb, var(--surface) 92%, transparent)",
                  borderColor: "var(--border)",
                  boxShadow: "var(--shadow)",
                }}
              >
                {/* Profile Header */}

                <div
                  className="mx-1 mb-2 mt-1 rounded-xl border-b"
                  style={{
                    backgroundColor: "var(--light-beige)",
                    borderColor: "var(--border)",
                  }}
                >
                  <div className="flex items-center gap-3 p-4">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border text-base font-bold"
                      style={{
                        backgroundColor: "var(--soft-gold)",
                        borderColor: "var(--champagne)",
                        color: "var(--primary)",
                      }}
                    >
                      {currentUser.photoURL ? (
                        <img
                          src={currentUser.photoURL}
                          alt={currentUser.name}
                          className="h-full w-full object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      ) : (
                        userInitial
                      )}
                    </div>

                    <div className="min-w-0">
                      <p
                        className="truncate text-[14px] font-semibold"
                        style={{ color: "var(--heading)" }}
                      >
                        {currentUser.name}
                      </p>

                      <p
                        className="mt-1 truncate text-[11px]"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {currentUser.email || "No email available"}
                      </p>

                      <span
                        className="mt-1.5 inline-block rounded-full px-2 py-0.5 text-[10px] font-medium capitalize"
                        style={{
                          backgroundColor: "var(--soft-gold)",
                          color: "var(--primary)",
                        }}
                      >
                        {currentUser.role === "admin"
                          ? "Administrator"
                          : currentUser.role}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Dropdown Links */}

                <div className="space-y-1 p-2">
                  {/* My Profile */}

                  <Link
                    to="/admin/profile"
                    onClick={() => setProfileOpen(false)}
                    className="group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-medium transition-all duration-200 hover:pl-4"
                    style={menuItemStyle}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor =
                        "var(--light-beige)";
                      e.currentTarget.style.color = "var(--primary)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "transparent";
                      e.currentTarget.style.color = "var(--text-secondary)";
                    }}
                  >
                    <span
                      className="flex h-8 w-8 items-center justify-center rounded-lg"
                      style={iconBoxStyle}
                    >
                      <User size={17} />
                    </span>
                    My Profile
                  </Link>

                  {/* Divider */}

                  <div
                    className="my-2 border-t"
                    style={{ borderColor: "var(--border)" }}
                  />

                  {/* Logout */}

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-medium transition-all duration-200 hover:pl-4"
                    style={{ color: "#D94B4B" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor =
                        "rgba(217, 75, 75, 0.08)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "transparent";
                    }}
                  >
                    <span
                      className="flex h-8 w-8 items-center justify-center rounded-lg"
                      style={{
                        backgroundColor: "rgba(217, 75, 75, 0.08)",
                        color: "#D94B4B",
                      }}
                    >
                      <LogOut size={17} />
                    </span>
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
