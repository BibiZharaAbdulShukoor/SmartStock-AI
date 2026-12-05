import { useState } from "react";
import { Menu, X, Search } from "lucide-react";
import logo from "../../assets/images/SmartStock-AI-Logo.png";

import ThemeSwitcher from "../ThemeSwitcher";
function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/", active: true },
    { name: "Dresses", href: "#dresses" },
    { name: "Rentals", href: "#rentals" },
    { name: "Orders", href: "#orders" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E9DED5] bg-[#FBF5EF]">
      {/* Main Navbar */}
      <nav
        className="flex h-[72px] w-full items-center justify-between"
        style={{
          paddingLeft: "5.55%",
          paddingRight: "4.45%",
          boxSizing: "border-box",
        }}
      >
        {/* Logo */}
        <a href="/" onClick={closeMenu} className="flex shrink-0 items-center">
          <img
            src={logo}
            alt="SmartStock AI Logo"
            className="h-[65px] w-[100px] shrink-0 object-contain"
          />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden shrink-0 items-center gap-[40px] lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`relative whitespace-nowrap text-[15px] font-medium transition-colors duration-200 ${link.active
                ? "text-[#A97928]"
                : "text-[#171412] hover:text-[#B98735]"
                }`}
            >
              {link.name}

              {link.active && (
                <span className="absolute -bottom-[12px] left-0 h-[2px] w-full bg-[#B98735]" />
              )}
            </a>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden shrink-0 items-center gap-[10px] lg:flex">
          {/* Search Bar */}
          <div
            className="flex h-[42px] w-[220px] shrink-0 items-center rounded-full border border-[#DDD3CB] bg-[#FFFAF6]"
            style={{
              paddingLeft: "11px",
              paddingRight: "11px",
              gap: "8px",
              boxSizing: "border-box",
            }}
          >
            <input
              type="text"
              placeholder="Search dresses..."
              className="h-full min-w-0 flex-1 bg-transparent text-[14px] text-[#292521] outline-none placeholder:text-[#77716B]"
              style={{
                padding: 0,
                margin: 0,
                border: "none",
                boxShadow: "none",
              }}
            />

            <Search
              size={21}
              strokeWidth={1.8}
              className="shrink-0 text-[#171412]"
            />
          </div>

          {/* Theme Switcher */}
          <ThemeSwitcher />

          {/* Login */}
          <a
            href="/login"
            className="flex h-[42px] w-[80px] shrink-0 items-center justify-center rounded-[10px] border border-[#B98735] text-[14px] font-medium text-[#171412] transition-colors duration-200 hover:bg-[#B98735] hover:text-white"
          >
            Login
          </a>

          {/* Sign Up */}
          <a
            href="/signup"
            className="flex h-[42px] w-[94px] shrink-0 items-center justify-center rounded-[10px] border border-[#B98735] bg-[#B98735] text-[14px] font-medium text-white transition-colors duration-200 hover:bg-[#A97928]"
          >
            Sign Up
          </a>
        </div>


        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#292521] hover:bg-[#EDE3D0] lg:hidden"
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="border-t border-[#E9DED5] bg-[#FBF5EF] px-5 py-4 lg:hidden">
          {/* Mobile Search */}
          <div className="mb-3 flex h-[40px] items-center gap-2 rounded-full border border-[#DDD3CB] bg-[#FFFAF6] px-4">
            <input
              type="text"
              placeholder="Search dresses..."
              className="h-full min-w-0 flex-1 bg-transparent text-sm text-[#292521] outline-none placeholder:text-[#77716B]"
            />

            <Search size={18} className="shrink-0 text-[#171412]" />
          </div>


          {/* Mobile Theme Switcher */}
          <div className="mb-3 flex justify-end">
            <ThemeSwitcher />
          </div>
          {/* Mobile Links */}
          <div className="flex flex-col">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                className={`border-b border-[#E9DED5] py-3 text-sm font-medium ${link.active
                  ? "text-[#A97928]"
                  : "text-[#292521] hover:text-[#B98735]"
                  }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Buttons */}
          <div className="mt-4 flex gap-3">
            <a
              href="/login"
              onClick={closeMenu}
              className="flex h-[40px] flex-1 items-center justify-center rounded-[10px] border border-[#B98735] text-sm font-medium text-[#292521]"
            >
              Login
            </a>

            <a
              href="/signup"
              onClick={closeMenu}
              className="flex h-[40px] flex-1 items-center justify-center rounded-[10px] bg-[#B98735] text-sm font-medium text-white"
            >
              Sign Up
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
