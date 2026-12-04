import { useState } from "react";

import {
  Search,
  Bell,
  Menu,
  ChevronDown,
  User,
  Settings,
  LogOut,
} from "lucide-react";

import { Link } from "react-router-dom";

function Navbar({ onMenuClick }) {
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 lg:left-[273px] z-50 h-[52px] border-b border-[#EAE1D7] bg-[#FFFDFA]">
      <nav className="flex h-full w-full items-center justify-between px-4 sm:px-6">
        {/* Left Side */}
        <div className="flex items-center gap-4">
          {/* Mobile Sidebar Button */}
          <button
            onClick={onMenuClick}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#655C53] hover:bg-[#F5EDE3] lg:hidden"
            aria-label="Open menu"
          >
            <Menu size={21} />
          </button>

          {/* Search */}
          <div
            className="hidden sm:flex h-[36px] w-[220px] md:w-[280px] shrink-0 items-center gap-3 rounded-full border border-[#E9DED3] bg-[#F8F1E9] px-3"
            style={{ marginLeft: "20px" }}
          >
            <Search
              size={16}
              strokeWidth={1.8}
              className="shrink-0 text-[#92877D]
               "
              style={{ marginLeft: "10px" }}
            />

            <input
              type="text"
              placeholder="Search here..."
              className="h-full min-w-0 w-full bg-transparent text-left text-xs text-[#292521] outline-none placeholder:text-[#92877D]"
            />
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Mobile Search */}
          <button
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#655C53] hover:bg-[#F5EDE3] sm:hidden"
            aria-label="Search"
          >
            <Search size={19} />
          </button>

          {/* Notification */}
          <Link
            to="/admin/notifications"
            className="relative flex h-9 w-9 items-center justify-center rounded-lg text-[#292521] transition hover:bg-[#F5EDE3]"
            aria-label="Notifications"
          >
            <Bell size={20} strokeWidth={1.7} />

            <span className="absolute right-[5px] top-[3px] flex h-[15px] min-w-[15px] items-center justify-center rounded-full bg-[#D94B4B] px-1 text-[9px] font-semibold text-white">
              3
            </span>
          </Link>

          {/* Divider */}
          <div className="hidden h-8 w-px bg-[#E9DED5] sm:block" />

          {/* Profile */}
          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-2 rounded-lg p-1 transition hover:bg-[#F8F1E9] sm:gap-2.5"
              style={{ marginRight: "20px" }}
            >
              {/* Avatar */}
              <div className="flex h-[35px] w-[35px] items-center justify-center rounded-full border border-[#E9DED5] bg-[#F3E8D8] text-sm font-bold text-[#A97928]">
                A
              </div>

              {/* Admin Name */}
              <span className="hidden text-[12px] font-medium text-[#292521] sm:block">
                Admin
              </span>

              <ChevronDown
                size={15}
                className={`hidden text-[#655C53] transition-transform sm:block ${
                  profileOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Dropdown */}
            {profileOpen && (
              <div
                className="absolute right-0 top-full mt-3 w-[250px] overflow-hidden rounded-2xl border border-[#E9DED3] bg-[#FFFDFA] shadow-[0_10px_35px_rgba(80,55,25,0.15)]"
                style={{
                  padding: "10px 12px",
                  boxSizing: "border-box",
                  marginTop: "8px",
                  marginRight: "8px",
                }}
              >
                {/* Profile Header */}
                <div
                  className="border-b border-[#EDE4D9] bg-[#FBF5EF] rounded-2xl "
                  style={{
                    margin: "2px 2px",
                    padding: "5px 8px",
                    boxSizing: "border-box",
                    marginBottom: "8px",
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#DFC99F] bg-[#F0E3CD] text-base font-bold text-[#A97928]">
                      A
                    </div>

                    <div className="min-w-0">
                      <p className="text-[14px] font-semibold text-[#292521]">
                        Admin User
                      </p>

                      <p className="mt-1 truncate text-[11px] text-[#92877D]">
                        admin@smartstock.com
                      </p>

                      <span className="mt-1.5 inline-block rounded-full bg-[#EFE2CA] px-2 py-0.5 text-[10px] font-medium text-[#A97928]">
                        Administrator
                      </span>
                    </div>
                  </div>
                </div>

                {/* Dropdown Links */}
                <div className="space-y-1 p-6">
                  <Link
                    to="/admin/settings"
                    onClick={() => setProfileOpen(false)}
                    className="group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-medium text-[#655C53] transition-all duration-200 hover:bg-[#F8F1E9] hover:pl-4 hover:text-[#A97928]"
                    style={{ marginBottom: "10px" }}
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F5EEE5] text-[#A97928] transition group-hover:bg-[#EEDFC6]">
                      <User size={17} />
                    </span>
                    My Profile
                  </Link>

                  <Link
                    to="/admin/settings"
                    onClick={() => setProfileOpen(false)}
                    className="group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-medium text-[#655C53] transition-all duration-200 hover:bg-[#F8F1E9] hover:pl-4 hover:text-[#A97928]"
                    style={{ marginBottom: "10px" }}
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F5EEE5] text-[#A97928] transition group-hover:bg-[#EEDFC6]">
                      <Settings size={17} />
                    </span>
                    Settings
                  </Link>

                  {/* Divider */}
                  <div className="my-2 border-t border-[#EDE4D9]" />

                  {/* Logout */}
                  <button
                    onClick={() => setProfileOpen(false)}
                    className="group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-medium text-[#D94B4B] transition-all duration-200 hover:bg-[#FFF0ED] hover:pl-4"
                    style={{ marginBottom: "10px", marginTop: "10px" }}
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF0ED] text-[#D94B4B]">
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
