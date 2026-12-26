import { useEffect, useState } from "react";
import { Bell, Menu, Search, ChevronDown, X } from "lucide-react";
import { Link } from "react-router-dom";

import { getNotifications, getStaffProfile } from "../../services/staffService";

import ThemeSwitcher from "../ThemeSwitcher";

export default function StaffNavbar({ onMenu }) {
  const [profile, setProfile] = useState(() => getStaffProfile());

  const [unread, setUnread] = useState(
    () => getNotifications().filter((n) => !n.read).length,
  );

  const [searchTerm, setSearchTerm] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);

  // =====================================
  // SYNC PROFILE AND NOTIFICATIONS
  // =====================================
  useEffect(() => {
    const sync = () => {
      const staffProfile = getStaffProfile();

      // Update name immediately
      setProfile({
        ...staffProfile,
        name: staffProfile.fullName || staffProfile.name || "Staff",
      });

      // Update unread notifications
      setUnread(getNotifications().filter((n) => !n.read).length);
    };

    // Initial sync
    sync();

    // Listen for staff data updates
    window.addEventListener("smartstock-staff-updated", sync);

    // Listen for profile name updates
    window.addEventListener("smartstock-user-updated", sync);

    // Listen for browser storage updates
    window.addEventListener("storage", sync);

    return () => {
      window.removeEventListener("smartstock-staff-updated", sync);
      window.removeEventListener("smartstock-user-updated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return (
    <header
      className="fixed left-0 right-0 top-0 z-30 h-[58px] border-b transition-all duration-300 lg:left-[273px]"
      style={{
        backgroundColor: "var(--surface)",
        borderColor: "var(--border)",
        boxShadow: "var(--shadow)",
      }}
    >
      <nav className="flex h-full w-full items-center justify-between px-4 sm:px-6">
        {/* Left Side */}
        <div className="flex items-center gap-4">
          {/* Mobile Sidebar Button */}
          <button
            type="button"
            onClick={onMenu}
            className="flex h-9 w-9 items-center justify-center rounded-lg transition-colors lg:hidden"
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

          {/* Desktop Search */}
          <div className="relative hidden sm:block">
            <div
              className="flex h-[36px] w-[220px] shrink-0 items-center gap-3 rounded-full border px-3 transition-colors duration-300 md:w-[280px]"
              style={{
                backgroundColor: "var(--light-beige)",
                borderColor: searchOpen ? "var(--primary)" : "var(--border)",
              }}
            >
              <Search
                size={16}
                strokeWidth={1.8}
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
                placeholder="Search here..."
                className="h-full w-full min-w-0 bg-transparent text-left text-xs outline-none"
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
          </div>

          {/* Mobile Title */}
          <p
            className="text-sm font-semibold sm:hidden"
            style={{ color: "var(--heading)" }}
          >
            Staff Panel
          </p>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Mobile Search */}
          <button
            type="button"
            onClick={() => {
              setSearchOpen(!searchOpen);
              setSearchTerm("");
            }}
            className="flex h-9 w-9 items-center justify-center rounded-lg transition-colors sm:hidden"
            style={{ color: "var(--text-secondary)" }}
            aria-label="Search"
          >
            <Search size={19} />
          </button>

          {/* Dark / Light Mode */}
          <ThemeSwitcher />

          {/* Notification */}
          <Link
            to="/staff/notifications"
            className="relative flex h-9 w-9 items-center justify-center rounded-lg transition-colors"
            style={{ color: "var(--text-secondary)" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "var(--light-beige)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
            }}
            aria-label="Notifications"
          >
            <Bell size={20} strokeWidth={1.8} />

            {unread > 0 && (
              <span className="absolute right-1 top-1 size-2 rounded-full bg-rose-500 ring-2 ring-[var(--surface)]" />
            )}
          </Link>

          {/* Divider */}
          <div
            className="hidden h-8 w-px sm:block"
            style={{ backgroundColor: "var(--border)" }}
          />

          {/* Profile */}
          <Link
            to="/staff/profile"
            className="flex items-center gap-2 rounded-lg p-1 transition sm:gap-2.5"
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "var(--light-beige)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
            }}
          >
            {/* Avatar */}
            <div
              className="flex h-[35px] w-[35px] items-center justify-center rounded-full border text-sm font-bold"
              style={{
                backgroundColor: "var(--light-beige)",
                borderColor: "var(--border)",
                color: "var(--primary)",
              }}
            >
              {(profile.name || "Staff")
                .split(" ")
                .map((x) => x[0])
                .slice(0, 2)
                .join("")
                .toUpperCase()}
            </div>

            {/* Name and Role */}
            <div className="hidden sm:block">
              <p
                className="text-[12px] font-medium"
                style={{ color: "var(--heading)" }}
              >
                {profile.name || "Staff"}
              </p>

              <p
                className="text-[10px]"
                style={{ color: "var(--text-secondary)" }}
              >
                {profile.role || "Staff Member"}
              </p>
            </div>

            <ChevronDown
              size={15}
              className="hidden sm:block"
              style={{ color: "var(--text-secondary)" }}
            />
          </Link>
        </div>
      </nav>

      {/* Mobile Search Panel */}
      {searchOpen && (
        <div
          className="absolute left-0 right-0 top-full border-b p-3 sm:hidden"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <div
            className="flex h-[36px] items-center gap-3 rounded-full border px-3"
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
              placeholder="Search here..."
              className="w-full bg-transparent text-xs outline-none"
              style={{ color: "var(--heading)" }}
              autoFocus
            />
          </div>
        </div>
      )}
    </header>
  );
}
