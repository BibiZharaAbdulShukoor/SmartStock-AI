import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import {
  Search,
  Menu,
  ChevronDown,
  User,
  LogOut,
  Bell,
  X,
  Package,
  ShoppingBag,
  CalendarDays,
  Users,
  ClipboardList,
  CheckCheck,
  Clock,
  ArrowRight,
  Inbox,
} from "lucide-react";

import { signOut } from "firebase/auth";
import { auth } from "../../firebase/firebase";

import {
  getStaffProfile,
  getTasks,
  getOrders,
  getRentals,
  getCustomers,
  getNotifications,
  markNotificationRead,
  markAllNotificationsRead,
} from "../../services/staffService";

import ThemeSwitcher from "../ThemeSwitcher";

// =====================================
// PROFILE
// =====================================

const getCurrentStaff = () => {
  try {
    const staff = getStaffProfile() || {};
    const firebaseUser = auth.currentUser;

    return {
      ...staff,
      name:
        staff.fullName || staff.name || firebaseUser?.displayName || "Staff",
      email: staff.email || firebaseUser?.email || "",
      photoURL:
        staff.photoURL ||
        staff.photoUrl ||
        staff.avatar ||
        firebaseUser?.photoURL ||
        "",
      role: staff.role || "Staff Member",
    };
  } catch {
    return {
      name: "Staff",
      email: "",
      photoURL: "",
      role: "Staff Member",
    };
  }
};

// =====================================
// SEARCH DATA
// =====================================

const getSearchData = () => {
  const tasks = getTasks();
  const orders = getOrders();
  const rentals = getRentals();
  const customers = getCustomers();

  return [
    ...tasks.map((item) => ({
      id: item.id,
      title: item.title || "Untitled Task",
      subtitle: `Task • ${item.status || "Pending"}`,
      icon: ClipboardList,
      path: "/staff/tasks",
      searchText: Object.values(item).join(" "),
    })),

    ...orders.map((item) => ({
      id: item.id,
      title: `Order #${item.id}`,
      subtitle: `Order • ${item.customer || ""} • ${item.status || ""}`,
      icon: ShoppingBag,
      path: "/staff/orders",
      searchText: Object.values(item).join(" "),
    })),

    ...rentals.map((item) => ({
      id: item.id,
      title: item.customer || item.customerName || `Rental #${item.id}`,
      subtitle: `Rental • ${item.dress || item.dressName || ""}`,
      icon: CalendarDays,
      path: "/staff/rentals",
      searchText: Object.values(item).join(" "),
    })),

    ...customers.map((item) => ({
      id: item.id,
      title: item.name || item.fullName || "Unnamed Customer",
      subtitle: `Customer • ${item.email || item.phone || ""}`,
      icon: Users,
      path: "/staff/customers",
      searchText: Object.values(item).join(" "),
    })),
  ];
};

// =====================================
// NOTIFICATION HELPERS
// =====================================

const getNotificationPath = (notification) => {
  const type = String(notification.type || "").toLowerCase();

  if (type === "task") return "/staff/tasks";
  if (type === "order") return "/staff/orders";
  if (type === "rental") return "/staff/rentals";
  if (type === "customer") return "/staff/customers";

  return "/staff/notifications";
};

const getNotificationIcon = (type) => {
  switch (String(type || "").toLowerCase()) {
    case "task":
      return ClipboardList;
    case "order":
      return ShoppingBag;
    case "rental":
      return CalendarDays;
    case "customer":
      return Users;
    case "inventory":
      return Package;
    default:
      return Bell;
  }
};

// =====================================
// NAVBAR
// =====================================

export default function StaffNavbar({ onMenu }) {
  const navigate = useNavigate();

  const profileRef = useRef(null);
  const notificationRef = useRef(null);
  const searchRef = useRef(null);

  const [profile, setProfile] = useState(getCurrentStaff);

  const [searchTerm, setSearchTerm] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);

  const [searchData, setSearchData] = useState(getSearchData);

  const [notifications, setNotifications] = useState(getNotifications);
  const [notificationOpen, setNotificationOpen] = useState(false);

  const [profileOpen, setProfileOpen] = useState(false);

  // =====================================
  // SYNC DATA
  // =====================================

  useEffect(() => {
    const sync = () => {
      setProfile(getCurrentStaff());
      setNotifications(getNotifications());
      setSearchData(getSearchData());
    };

    sync();

    window.addEventListener("storage", sync);
    window.addEventListener("smartstock-staff-updated", sync);
    window.addEventListener("smartstock-user-updated", sync);
    window.addEventListener("smartstock:data-updated", sync);

    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("smartstock-staff-updated", sync);
      window.removeEventListener("smartstock-user-updated", sync);
      window.removeEventListener("smartstock:data-updated", sync);
    };
  }, []);

  // =====================================
  // CLOSE MENUS ON OUTSIDE CLICK
  // =====================================

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }

      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setNotificationOpen(false);
      }

      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  // =====================================
  // SEARCH RESULTS
  // =====================================

  const filteredResults = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    if (!query) return [];

    return searchData
      .filter((item) => {
        const text =
          `${item.title} ${item.subtitle} ${item.searchText}`.toLowerCase();

        return text.includes(query);
      })
      .slice(0, 10);
  }, [searchTerm, searchData]);

  const handleSearchResult = (item) => {
    navigate(item.path);

    setSearchTerm("");
    setSearchOpen(false);
  };

  const handleSearchKeyDown = (event) => {
    if (event.key === "Enter" && filteredResults.length > 0) {
      handleSearchResult(filteredResults[0]);
    }

    if (event.key === "Escape") {
      setSearchOpen(false);
    }
  };

  // =====================================
  // NOTIFICATION COUNTS
  // =====================================

  const unreadCount = notifications.filter((n) => !n.read).length;

  // =====================================
  // OPEN NOTIFICATION
  // =====================================

  const handleNotificationClick = (notification) => {
    if (!notification.read) {
      markNotificationRead(notification.id);
      setNotifications(getNotifications());
    }

    setNotificationOpen(false);

    navigate(getNotificationPath(notification));
  };

  // =====================================
  // MARK ALL AS READ
  // =====================================

  const handleMarkAllRead = () => {
    markAllNotificationsRead();
    setNotifications(getNotifications());
  };

  // =====================================
  // VIEW ALL NOTIFICATIONS
  // =====================================

  const handleViewAll = () => {
    setNotificationOpen(false);
    navigate("/staff/notifications");
  };

  // =====================================
  // LOGOUT
  // =====================================

  const handleLogout = async () => {
    try {
      await signOut(auth);

      localStorage.removeItem("smartstock_current_user");
      sessionStorage.removeItem("smartstock_current_user");

      setProfileOpen(false);

      navigate("/login?logout=staff", { replace: true });
    } catch (error) {
      console.error("Staff logout error:", error);
      alert("Logout failed. Please try again.");
    }
  };

  // =====================================
  // USER INITIALS
  // =====================================

  const userInitials =
    (profile.name || "Staff")
      .trim()
      .split(/\s+/)
      .map((word) => word[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "S";

  const menuItemStyle = {
    color: "var(--text-secondary)",
  };

  const iconBoxStyle = {
    backgroundColor: "var(--light-beige)",
    color: "var(--primary)",
  };

  // =====================================
  // RENDER
  // =====================================

  return (
    <header
      className="fixed left-0 right-0 top-0 z-50 h-[68px] transition-all duration-300 lg:left-[273px]"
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
          {/* MOBILE MENU */}

          <button
            type="button"
            onClick={onMenu}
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

          {/* PAGE TITLE */}

          <div>
            <h1
              className="text-[21px] font-semibold tracking-tight"
              style={{
                color: "var(--heading)",
                fontFamily: "Georgia, serif",
              }}
            >
              Staff Panel
            </h1>
          </div>
        </div>

        {/* =====================================
            CENTER - DESKTOP SEARCH
        ===================================== */}

        <div
          className="relative hidden flex-1 sm:block sm:max-w-[340px] lg:max-w-[380px]"
          ref={searchRef}
        >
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
              placeholder="Search tasks, orders..."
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

          {/* DESKTOP SEARCH RESULTS */}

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
                        key={`${item.path}-${item.id}-${index}`}
                        type="button"
                        onClick={() => handleSearchResult(item)}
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

                        <ArrowRight
                          size={14}
                          style={{ color: "var(--text-secondary)" }}
                        />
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
          {/* MOBILE SEARCH BUTTON */}

          <button
            type="button"
            onClick={() => {
              setSearchOpen(!searchOpen);
              setSearchTerm("");
              setProfileOpen(false);
              setNotificationOpen(false);
            }}
            className="flex h-9 w-9 items-center justify-center rounded-xl transition-colors sm:hidden"
            style={{
              color: "var(--text-secondary)",
              backgroundColor: searchOpen
                ? "var(--light-beige)"
                : "transparent",
            }}
            aria-label="Search"
          >
            <Search size={19} />
          </button>

          {/* THEME SWITCHER */}

          <div className="flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300">
            <ThemeSwitcher />
          </div>

          {/* NOTIFICATIONS */}

          <div className="relative" ref={notificationRef}>
            <button
              type="button"
              onClick={() => {
                setNotificationOpen(!notificationOpen);
                setProfileOpen(false);
                setSearchOpen(false);
              }}
              className="relative flex h-10 w-10 items-center justify-center rounded-full transition-colors"
              style={{
                color: "var(--text-secondary)",
                backgroundColor: notificationOpen
                  ? "var(--light-beige)"
                  : "transparent",
              }}
              aria-label="Open notifications"
            >
              <Bell size={20} strokeWidth={1.8} />

              {unreadCount > 0 && (
                <span className="absolute right-0 top-0 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-rose-500 px-1 text-[9px] font-bold text-white ring-2 ring-[var(--surface)]">
                  {unreadCount > 99 ? "99+" : unreadCount}
                </span>
              )}
            </button>

            {/* NOTIFICATION DROPDOWN */}

            {notificationOpen && (
              <div
                className="absolute right-0 top-full z-[110] mt-3 w-[340px] max-w-[calc(100vw-24px)] overflow-hidden rounded-2xl border shadow-xl sm:w-[390px]"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--border)",
                  boxShadow: "var(--shadow)",
                }}
              >
                {/* HEADER */}

                <div
                  className="flex items-center justify-between border-b px-4 py-3"
                  style={{ borderColor: "var(--border)" }}
                >
                  <div>
                    <h3
                      className="text-sm font-semibold"
                      style={{ color: "var(--heading)" }}
                    >
                      Notifications
                    </h3>

                    <p
                      className="mt-1 text-[10px]"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {unreadCount > 0
                        ? `${unreadCount} unread notifications`
                        : "You are all caught up"}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        onClick={handleMarkAllRead}
                        className="flex items-center gap-1 text-[10px] font-semibold"
                        style={{ color: "var(--primary)" }}
                      >
                        <CheckCheck size={14} />
                        Mark all read
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setNotificationOpen(false)}
                      className="flex h-7 w-7 items-center justify-center rounded-lg"
                      style={{ color: "var(--text-secondary)" }}
                      aria-label="Close notifications"
                    >
                      <X size={16} />
                    </button>
                  </div>
                </div>

                {/* NOTIFICATION LIST */}

                <div className="max-h-[390px] overflow-y-auto">
                  {notifications.length > 0 ? (
                    notifications.map((notification) => {
                      const Icon = getNotificationIcon(notification.type);

                      return (
                        <button
                          key={notification.id}
                          type="button"
                          onClick={() => handleNotificationClick(notification)}
                          className="flex w-full items-start gap-3 border-b px-4 py-3 text-left transition-colors"
                          style={{
                            borderColor: "var(--border)",
                            backgroundColor: notification.read
                              ? "transparent"
                              : "var(--light-beige)",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor =
                              "var(--light-beige)";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor =
                              notification.read
                                ? "transparent"
                                : "var(--light-beige)";
                          }}
                        >
                          <span
                            className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                            style={iconBoxStyle}
                          >
                            <Icon size={17} />
                          </span>

                          <span className="min-w-0 flex-1">
                            <span className="flex items-start justify-between gap-2">
                              <span
                                className="text-xs font-semibold"
                                style={{ color: "var(--heading)" }}
                              >
                                {notification.title || "Notification"}
                              </span>

                              {!notification.read && (
                                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-rose-500" />
                              )}
                            </span>

                            <span
                              className="mt-1 block text-[11px] leading-5"
                              style={{ color: "var(--text-secondary)" }}
                            >
                              {notification.message || ""}
                            </span>

                            <span
                              className="mt-2 flex items-center gap-1 text-[10px]"
                              style={{ color: "var(--text-secondary)" }}
                            >
                              <Clock size={11} />
                              {notification.time || "Recently"}
                            </span>
                          </span>
                        </button>
                      );
                    })
                  ) : (
                    <div className="px-5 py-10 text-center">
                      <Inbox
                        size={30}
                        className="mx-auto mb-3"
                        style={{ color: "var(--text-secondary)" }}
                      />

                      <p
                        className="text-xs font-semibold"
                        style={{ color: "var(--heading)" }}
                      >
                        No notifications yet
                      </p>

                      <p
                        className="mt-1 text-[10px]"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        New updates will appear here.
                      </p>
                    </div>
                  )}
                </div>

                {/* VIEW ALL */}

                <button
                  type="button"
                  onClick={handleViewAll}
                  className="flex w-full items-center justify-center gap-2 border-t px-4 py-3 text-xs font-semibold transition-colors"
                  style={{
                    borderColor: "var(--border)",
                    color: "var(--primary)",
                    backgroundColor: "var(--surface)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor =
                      "var(--light-beige)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "var(--surface)";
                  }}
                >
                  View All Notifications
                  <ArrowRight size={14} />
                </button>
              </div>
            )}
          </div>

          {/* DIVIDER */}

          <div
            className="hidden h-8 w-px sm:block"
            style={{ backgroundColor: "var(--border)" }}
          />

          {/* =====================================
              PROFILE
          ===================================== */}

          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => {
                setProfileOpen(!profileOpen);
                setNotificationOpen(false);
                setSearchOpen(false);
              }}
              className="flex items-center gap-2 rounded-xl p-1.5 transition-all duration-300 sm:gap-3"
              style={{ color: "var(--heading)" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "var(--light-beige)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
              }}
              aria-label="Open profile menu"
            >
              {/* AVATAR */}

              <div
                className="flex h-[37px] w-[37px] items-center justify-center overflow-hidden rounded-full border text-sm font-bold"
                style={{
                  backgroundColor: "var(--light-beige)",
                  borderColor: "var(--border)",
                  color: "var(--primary)",
                }}
              >
                {profile.photoURL ? (
                  <img
                    src={profile.photoURL}
                    alt={profile.name}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                ) : (
                  userInitials
                )}
              </div>

              {/* USER NAME */}

              <span
                className="hidden max-w-[130px] truncate text-[12px] font-medium sm:block"
                style={{ color: "var(--heading)" }}
              >
                {profile.name}
              </span>

              <ChevronDown
                size={15}
                className={`hidden transition-transform duration-300 sm:block ${
                  profileOpen ? "rotate-180" : ""
                }`}
                style={{ color: "var(--text-secondary)" }}
              />
            </button>

            {/* PROFILE DROPDOWN */}

            {profileOpen && (
              <div
                className="absolute right-0 top-full z-[110] mt-3 w-[260px] overflow-hidden rounded-2xl border backdrop-blur-xl transition-colors duration-300"
                style={{
                  backgroundColor:
                    "color-mix(in srgb, var(--surface) 92%, transparent)",
                  borderColor: "var(--border)",
                  boxShadow: "var(--shadow)",
                }}
              >
                {/* PROFILE HEADER */}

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
                      {profile.photoURL ? (
                        <img
                          src={profile.photoURL}
                          alt={profile.name}
                          className="h-full w-full object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      ) : (
                        userInitials
                      )}
                    </div>

                    <div className="min-w-0">
                      <p
                        className="truncate text-[14px] font-semibold"
                        style={{ color: "var(--heading)" }}
                      >
                        {profile.name}
                      </p>

                      <p
                        className="mt-1 truncate text-[11px]"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {profile.email || "No email available"}
                      </p>

                      <span
                        className="mt-1.5 inline-block rounded-full px-2 py-0.5 text-[10px] font-medium capitalize"
                        style={{
                          backgroundColor: "var(--soft-gold)",
                          color: "var(--primary)",
                        }}
                      >
                        {profile.role}
                      </span>
                    </div>
                  </div>
                </div>

                {/* DROPDOWN LINKS */}

                <div className="space-y-1 p-2">
                  {/* MY PROFILE */}

                  <Link
                    to="/staff/profile"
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

                  {/* DIVIDER */}

                  <div
                    className="my-2 border-t"
                    style={{ borderColor: "var(--border)" }}
                  />

                  {/* LOGOUT */}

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

      {/* =====================================
          MOBILE SEARCH PANEL
      ===================================== */}

      {searchOpen && (
        <div
          className="absolute left-0 right-0 top-full z-[100] border-b p-3 sm:hidden"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--border)",
            boxShadow: "var(--shadow)",
          }}
        >
          <div
            className="flex h-[42px] items-center gap-3 rounded-xl border px-3"
            style={{
              backgroundColor: "var(--light-beige)",
              borderColor: "var(--border)",
            }}
          >
            <Search size={16} style={{ color: "var(--text-secondary)" }} />

            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              placeholder="Search tasks, orders, rentals..."
              className="w-full bg-transparent text-xs outline-none"
              style={{ color: "var(--heading)" }}
              autoFocus
            />

            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setSearchOpen(false);
              }}
              aria-label="Close search"
            >
              <X size={15} style={{ color: "var(--text-secondary)" }} />
            </button>
          </div>

          {searchTerm.trim() && (
            <div
              className="mt-2 max-h-[280px] overflow-y-auto rounded-xl border p-1"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border)",
              }}
            >
              {filteredResults.length > 0 ? (
                filteredResults.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <button
                      key={`${item.path}-${item.id}-${index}`}
                      type="button"
                      onClick={() => handleSearchResult(item)}
                      className="flex w-full items-center gap-3 rounded-lg p-3 text-left transition-colors"
                      style={{ color: "var(--heading)" }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor =
                          "var(--light-beige)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "transparent";
                      }}
                    >
                      <Icon size={17} style={{ color: "var(--primary)" }} />

                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-xs font-semibold">
                          {item.title}
                        </span>

                        <span
                          className="mt-1 block truncate text-[10px]"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {item.subtitle}
                        </span>
                      </span>

                      <ArrowRight
                        size={14}
                        style={{ color: "var(--text-secondary)" }}
                      />
                    </button>
                  );
                })
              ) : (
                <p
                  className="px-3 py-5 text-center text-xs"
                  style={{ color: "var(--text-secondary)" }}
                >
                  No results found
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </header>
  );
}
