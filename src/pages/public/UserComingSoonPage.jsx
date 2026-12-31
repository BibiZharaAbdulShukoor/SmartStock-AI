import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase/firebase";

import {
  Sparkles,
  ArrowLeft,
  ShieldCheck,
  LogOut,
  Loader2,
} from "lucide-react";

import logo from "../../assets/images/SmartStock-AI-Logo.png";

export default function UserComingSoonPage() {
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);

    try {
      await signOut(auth);

      localStorage.removeItem("smartstock_current_user");
      sessionStorage.removeItem("smartstock_current_user");

      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout error:", error);
      setLoggingOut(false);
    }
  };

  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-[var(--background)] px-4 py-8 text-[var(--heading)]">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -right-36 -top-36 h-96 w-96 rounded-full bg-[var(--light-beige)] opacity-50 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-36 -left-36 h-96 w-96 rounded-full bg-[var(--soft-gold)] opacity-30 blur-3xl" />

      {/* Main Card */}
      <section className="relative w-full max-w-xl rounded-[32px] border border-[var(--border)] bg-[var(--surface)] px-6 py-10 text-center shadow-[var(--shadow)] sm:px-12">
        {/* Logo */}
        <img
          src={logo}
          alt="SmartStock AI"
          className="mx-auto mb-7 h-20 w-48 object-contain"
        />

        {/* Icon */}
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--light-beige)] text-[var(--primary)]">
          <Sparkles size={28} />
        </div>

        <p className="mb-3 text-xs font-semibold uppercase tracking-[3px] text-[var(--primary)]">
          SmartStock AI
        </p>

        {/* Heading */}
        <h1 className="font-serif text-3xl font-semibold sm:text-4xl">
          User Frontend Coming Soon
        </h1>

        {/* Description */}
        <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-[var(--text-secondary)]">
          Your account is ready. The customer experience is currently being
          developed and will be available soon.
        </p>

        {/* Account Status */}
        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--background)] px-4 py-2 text-xs text-[var(--text-secondary)]">
          <ShieldCheck size={15} className="text-[var(--primary)]" />
          Your account is securely signed in
        </div>

        {/* Buttons */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {/* Back to Home */}
          <Link
            to="/"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--background)] px-6 py-3 text-sm font-semibold text-[var(--heading)] transition duration-300 hover:-translate-y-1 hover:border-[var(--primary)] hover:text-[var(--primary)] sm:w-auto"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>

          {/* Log Out */}
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white shadow-[var(--shadow)] transition duration-300 hover:-translate-y-1 hover:bg-[var(--primary-hover)] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {loggingOut ? (
              <>
                <Loader2 size={17} className="animate-spin" />
                Logging Out...
              </>
            ) : (
              <>
                <LogOut size={17} />
                Log Out
              </>
            )}
          </button>
        </div>
      </section>
    </main>
  );
}
