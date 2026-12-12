import { useState } from "react";

import {
  Search,
  Menu,
  ChevronDown,
  User,
  Settings,
  LogOut,
} from "lucide-react";

import { Link } from "react-router-dom";
import NotificationDropdown from "./NotificationDropdown";
import ThemeSwitcher from "../ThemeSwitcher";

function Navbar({ onMenuClick }) {
  const [profileOpen, setProfileOpen] = useState(false);

  const menuItemStyle = {
    color: "var(--text-secondary)",
  };

  const iconBoxStyle = {
    backgroundColor: "var(--light-beige)",
    color: "var(--primary)",
  };

  return (
    <header
      className="fixed left-0 right-0 top-0 z-50 h-[58px] border-b backdrop-blur-xl transition-all duration-300 lg:left-[273px]"
      style={{
        backgroundColor: "color-mix(in srgb, var(--surface) 72%, transparent)",
        borderColor: "var(--border)",
      }}
    >
      <nav className="flex h-full w-full items-center justify-between px-4 sm:px-6">
        {/* Left Side */}
        <div className="flex items-center gap-4">
          {/* Mobile Sidebar Button */}
          <button
            type="button"
            onClick={onMenuClick}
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

          {/* Search */}
          <div
            className="hidden h-[36px] w-[220px] shrink-0 items-center gap-3 rounded-full border px-3 transition-colors duration-300 sm:flex md:w-[280px]"
            style={{
              backgroundColor: "var(--light-beige)",
              borderColor: "var(--border)",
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
              placeholder="Search here..."
              className="h-full w-full min-w-0 bg-transparent text-left text-xs outline-none"
              style={{ color: "var(--heading)" }}
            />
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Mobile Search */}
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-lg transition-colors sm:hidden"
            style={{ color: "var(--text-secondary)" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "var(--light-beige)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
            }}
            aria-label="Search"
          >
            <Search size={19} />
          </button>

          {/* Dark / Light Mode */}
          <ThemeSwitcher />

          {/* Notification */}
          <NotificationDropdown />

          {/* Divider */}
          <div
            className="hidden h-8 w-px sm:block"
            style={{ backgroundColor: "var(--border)" }}
          />

          {/* Profile */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setProfileOpen(!profileOpen)}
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
                A
              </div>

              {/* Admin Name */}
              <span
                className="hidden text-[12px] font-medium sm:block"
                style={{ color: "var(--heading)" }}
              >
                Admin
              </span>

              <ChevronDown
                size={15}
                className={`hidden transition-transform sm:block ${
                  profileOpen ? "rotate-180" : ""
                }`}
                style={{ color: "var(--text-secondary)" }}
              />
            </button>

            {/* Dropdown */}
            {profileOpen && (
              <div
                className="absolute right-0 top-full mt-3 w-[250px] overflow-hidden rounded-2xl border shadow-xl backdrop-blur-xl transition-colors duration-300"
                style={{
                  backgroundColor:
                    "color-mix(in srgb, var(--surface) 92%, transparent)",
                  borderColor: "var(--border)",
                  boxShadow: "var(--shadow)",
                }}
              >
                {/* Profile Header */}
                <div
                  className="mx-0.5 mb-2 mt-0.5 rounded-2xl border-b"
                  style={{
                    backgroundColor: "var(--light-beige)",
                    borderColor: "var(--border)",
                  }}
                >
                  <div className="flex items-center gap-3 p-3">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border text-base font-bold"
                      style={{
                        backgroundColor: "var(--soft-gold)",
                        borderColor: "var(--champagne)",
                        color: "var(--primary)",
                      }}
                    >
                      A
                    </div>

                    <div className="min-w-0">
                      <p
                        className="text-[14px] font-semibold"
                        style={{ color: "var(--heading)" }}
                      >
                        Admin User
                      </p>

                      <p
                        className="mt-1 truncate text-[11px]"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        admin@smartstock.com
                      </p>

                      <span
                        className="mt-1.5 inline-block rounded-full px-2 py-0.5 text-[10px] font-medium"
                        style={{
                          backgroundColor: "var(--soft-gold)",
                          color: "var(--primary)",
                        }}
                      >
                        Administrator
                      </span>
                    </div>
                  </div>
                </div>

                {/* Dropdown Links */}
                <div className="space-y-1 p-1">
                  <Link
                    to="/admin/settings"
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

                  <Link
                    to="/admin/settings"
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
                      <Settings size={17} />
                    </span>
                    Settings
                  </Link>

                  {/* Divider */}
                  <div
                    className="my-2 border-t"
                    style={{ borderColor: "var(--border)" }}
                  />

                  {/* Logout */}
                  <button
                    type="button"
                    onClick={() => setProfileOpen(false)}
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
