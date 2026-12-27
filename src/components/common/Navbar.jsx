import logo from "../../assets/images/SmartStock-AI-Logo.png";
import ThemeSwitcher from "../ThemeSwitcher";

function Navbar() {
  return (
    <header className="sticky top-0 z-[9999] w-full border-b border-[var(--border)] bg-[var(--surface)] shadow-md transition-colors duration-300">
      <nav className="flex h-[72px] w-full items-center justify-between px-6 sm:px-10 lg:px-[5.55%]">
        {/* Logo */}
        <a href="/" className="flex shrink-0 items-center">
          <img
            src={logo}
            alt="SmartStock AI Logo"
            className="h-[65px] w-[100px] shrink-0 object-contain"
          />
        </a>

        {/* Navbar Actions */}
        <div className="flex shrink-0 items-center gap-3">
          <ThemeSwitcher />

          <a
            href="/login"
            className="flex h-[38px] w-[85px] shrink-0 items-center justify-center rounded-[10px] border border-[var(--primary)] text-[14px] font-medium text-[var(--heading)] transition-all duration-300 hover:bg-[var(--primary)] hover:text-white"
          >
            Login
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
