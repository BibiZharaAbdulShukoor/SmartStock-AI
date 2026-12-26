import { useState } from "react";
import {
  browserLocalPersistence,
  browserSessionPersistence,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../../firebase/firebase";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../assets/images/SmartStock-AI-Logo.png";
import bridalImage from "../../assets/images/bridal-login.png";

import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  UserRound,
  Pencil,
} from "lucide-react";

export default function LoginPage() {
  const navigate = useNavigate();

  // Form States
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Message and Loading States
  const [message, setMessage] = useState({
    type: "",
    text: "",
  });

  const [loading, setLoading] = useState(false);

  // Input Styles
  const inputWrapperStyle = {
    position: "relative",
    width: "100%",
  };

  const inputIconStyle = {
    position: "absolute",
    left: "20px",
    top: "50%",
    transform: "translateY(-50%)",
    color: "var(--text-secondary)",
    pointerEvents: "none",
  };

  const inputStyle = {
    width: "100%",
    height: "50px",
    paddingLeft: "58px",
    paddingRight: "20px",
    border: "1px solid var(--border)",
    borderRadius: "15px",
    background: "transparent",
    color: "var(--heading)",
    fontSize: "14px",
    textAlign: "left",
    outline: "none",
    transition: "all 0.3s ease",
  };

  const validateEmail = (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });

    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail || !password) {
      setMessage({
        type: "error",
        text: "Please fill in all required fields.",
      });
      return;
    }

    if (!validateEmail(normalizedEmail)) {
      setMessage({
        type: "error",
        text: "Please enter a valid email address.",
      });
      return;
    }

    setLoading(true);

    try {
      await setPersistence(
        auth,
        rememberMe ? browserLocalPersistence : browserSessionPersistence,
      );

      const credential = await signInWithEmailAndPassword(
        auth,
        normalizedEmail,
        password,
      );

      // Role and account status are read from Firestore, never from form input.
      const userRef = doc(db, "users", credential.user.uid);
      const userSnapshot = await getDoc(userRef);

      if (!userSnapshot.exists()) {
        await signOut(auth);
        setMessage({
          type: "error",
          text: "Your account profile was not found. Please contact the administrator.",
        });
        return;
      }

      const profile = userSnapshot.data();
      const role = profile.role;

      if (profile.status !== "active") {
        await signOut(auth);
        setMessage({
          type: "error",
          text: "Your account is not active. Please contact the administrator.",
        });
        return;
      }

      const normalizedRole = String(role || "").toLowerCase();

      if (!["admin", "manager", "staff"].includes(normalizedRole)) {
        await signOut(auth);

        setMessage({
          type: "error",
          text: "Your account role is not valid.",
        });

        return;
      }

      const currentUser = {
        id: credential.user.uid,
        name: profile.fullName || profile.name || "SmartStock User",
        fullName: profile.fullName || profile.name || "SmartStock User",
        email: credential.user.email,
        role: normalizedRole,
        status: String(profile.status || "").toLowerCase(),
      };

      // Save user for ProtectedRoute
      const userData = JSON.stringify(currentUser);

      if (rememberMe) {
        localStorage.setItem("smartstock_current_user", userData);
        sessionStorage.removeItem("smartstock_current_user");
      } else {
        sessionStorage.setItem("smartstock_current_user", userData);
        localStorage.removeItem("smartstock_current_user");
      }

      setMessage({
        type: "success",
        text: `Login successful! Welcome, ${currentUser.name}.`,
      });

      window.setTimeout(() => {
        if (normalizedRole === "staff") {
          navigate("/staff/dashboard", { replace: true });
        } else {
          navigate("/admin/dashboard", { replace: true });
        }
      }, 500);
    } catch (error) {
      console.error("Firebase login error:", error);
      const errorMessages = {
        "auth/invalid-credential": "Incorrect email or password.",
        "auth/user-not-found": "No account exists with this email.",
        "auth/wrong-password": "Incorrect email or password.",
        "auth/invalid-email": "Please enter a valid email address.",
        "auth/too-many-requests": "Too many attempts. Please try again later.",
        "auth/network-request-failed":
          "Network error. Check your internet connection.",
      };
      setMessage({
        type: "error",
        text: errorMessages[error.code] || "Login failed. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-dvh w-full items-center justify-center overflow-x-hidden overflow-y-auto bg-[var(--background)] px-3 py-4 sm:px-5 lg:h-dvh lg:min-h-0 lg:overflow-hidden lg:px-6 lg:py-3">
      {/* Main Login Card */}
      <div className="mx-auto grid min-h-[620px] w-full max-w-[1050px] grid-cols-1 overflow-hidden rounded-[24px] bg-[var(--surface)] shadow-[0_8px_30px_rgba(75,45,25,0.14)] sm:rounded-[30px] lg:h-[min(700px,calc(100dvh-24px))] lg:min-h-0 lg:grid-cols-2 lg:rounded-[36px]">
        {/* LEFT PANEL - LOGIN FORM */}
        <section className="flex min-h-full flex-col bg-[var(--surface)] px-5 py-6 sm:px-8 lg:min-h-0 lg:overflow-hidden lg:px-9 lg:py-6 xl:px-11">
          {/* FORM CONTENT */}
          <div className="mx-auto flex w-full max-w-[400px] flex-1 flex-col items-center justify-center gap-2.5 lg:translate-x-10">
            {/* Logo and Welcome Section */}
            <div className="flex w-full flex-col items-center text-center">
              <img
                src={logo}
                alt="SmartStock AI Logo"
                className="mb-1 h-[70px] w-[170px] object-contain"
              />

              <h1 className="font-serif text-[29px] font-medium leading-tight tracking-wide text-[var(--heading)] sm:text-[33px]">
                Welcome Back!
              </h1>

              <p className="mt-1 text-sm tracking-wide text-[var(--text-secondary)]">
                Please Login to access your account
              </p>
            </div>

            {/* Login and Sign Up Tabs */}
            <div className="grid w-full grid-cols-2 gap-3">
              <button
                type="button"
                className="flex h-[44px] items-center justify-center gap-2 rounded-full border border-[var(--primary)] bg-[var(--primary)] text-sm font-semibold text-white shadow-[0_4px_12px_rgba(197,150,61,0.22)]"
              >
                <UserRound size={18} strokeWidth={1.8} />
                Login
              </button>

              <Link
                to="/signup"
                className="flex h-[44px] items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] text-sm font-semibold text-[var(--text-secondary)] transition-all duration-300 hover:border-[var(--primary)] hover:bg-[var(--light-beige)]"
              >
                <Pencil size={18} strokeWidth={1.8} />
                Sign Up
              </Link>
            </div>

            {/* Mobile Bridal Image Banner */}
            <div className="relative mb-1 h-[105px] w-full overflow-hidden rounded-[14px] sm:h-[125px] lg:hidden">
              <img
                src="/images/bridal-login.jpg"
                alt="Elegant bridal fashion"
                className="h-full w-full object-cover object-[center_20%]"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-[#292521]/65 via-transparent to-transparent" />

              <div className="absolute bottom-3 left-4 right-4">
                <h2 className="font-serif text-xl italic text-[var(--champagne)] sm:text-2xl">
                  Elegance Meets Intelligence
                </h2>

                <p className="mt-1 text-[11px] text-white/90 sm:text-xs">
                  A smarter way to manage your bridal collection.
                </p>
              </div>
            </div>

            {/* LOGIN FORM */}
            <form
              onSubmit={handleSubmit}
              className="flex w-full flex-col gap-2.5"
            >
              {/* Email Input */}
              <div style={inputWrapperStyle}>
                <Mail size={22} strokeWidth={1.7} style={inputIconStyle} />

                <input
                  type="text"
                  inputMode="email"
                  autoComplete="email"
                  dir="ltr"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  style={inputStyle}
                  onFocus={(e) => {
                    e.target.style.borderColor = "var(--primary)";
                    e.target.style.boxShadow =
                      "0 0 0 2px rgba(197, 150, 61, 0.1)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "var(--border)";
                    e.target.style.boxShadow = "none";
                  }}
                />
              </div>

              {/* Password Input */}
              <div style={inputWrapperStyle}>
                <Lock size={22} strokeWidth={1.7} style={inputIconStyle} />

                <input
                  type={showPassword ? "text" : "password"}
                  dir="ltr"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  style={{
                    ...inputStyle,
                    paddingRight: "55px",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "var(--primary)";
                    e.target.style.boxShadow =
                      "0 0 0 2px rgba(197, 150, 61, 0.1)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "var(--border)";
                    e.target.style.boxShadow = "none";
                  }}
                />

                {/* Show / Hide Password */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] transition hover:text-[var(--primary-hover)]"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff size={22} strokeWidth={1.7} />
                  ) : (
                    <Eye size={22} strokeWidth={1.7} />
                  )}
                </button>
              </div>

              {/* Remember Me and Forgot Password */}
              <div className="flex w-full items-center justify-between gap-3 pt-0.5">
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-[16px] w-[16px] cursor-pointer accent-[var(--primary)]"
                  />

                  <span className="text-[13px] text-[var(--text-secondary)]">
                    Remember Me
                  </span>
                </label>

                <Link
                  to="/forgot-password"
                  className="text-[13px] font-medium text-[var(--primary)] transition hover:text-[var(--primary-hover)]"
                >
                  Forgot Password?
                </Link>
              </div>

              {/* Validation Messages */}
              {message.text && (
                <div
                  className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-xs ${
                    message.type === "success"
                      ? "border-green-200 bg-green-50 text-green-700"
                      : "border-red-200 bg-red-50 text-red-600"
                  }`}
                >
                  {message.type === "success" ? (
                    <CheckCircle2 size={17} />
                  ) : (
                    <AlertCircle size={17} />
                  )}

                  <span>{message.text}</span>
                </div>
              )}

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading}
                className="group flex h-[48px] w-full items-center justify-center gap-3 rounded-full bg-[var(--primary)] text-[13px] font-semibold tracking-wide text-white shadow-[0_5px_15px_rgba(197,150,61,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--primary-hover)] hover:shadow-[0_8px_20px_rgba(197,150,61,0.3)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span>{loading ? "Signing In..." : "Login"}</span>

                {!loading && (
                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                )}
              </button>
            </form>

            {/* Social Login Divider */}
            <div className="flex w-full items-center gap-3">
              <div className="h-px flex-1 bg-[var(--border)]" />

              <span className="whitespace-nowrap text-xs tracking-wide text-[var(--text-secondary)]">
                Or continue with
              </span>

              <div className="h-px flex-1 bg-[var(--border)]" />
            </div>

            {/* Social Login Buttons */}
            <div className="grid w-full grid-cols-2 gap-3 sm:gap-4">
              {/* Google Button */}
              <button
                type="button"
                className="flex h-[42px] items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] text-[13px] font-medium text-[var(--heading)] transition duration-300 hover:border-[var(--primary)] hover:bg-[var(--light-beige)]"
              >
                <svg
                  viewBox="0 0 48 48"
                  className="h-[18px] w-[18px] shrink-0"
                  aria-hidden="true"
                >
                  <path
                    fill="#EA4335"
                    d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
                    transform="translate(0 4)"
                  />

                  <path
                    fill="#4285F4"
                    d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.25 5.48-4.71 7.18l7.56 5.87c4.41-4.08 7.19-10.09 7.19-17.52Z"
                  />

                  <path
                    fill="#FBBC05"
                    d="M10.53 28.59a14.4 14.4 0 0 1 0-9.18l-7.98-6.19a23.9 23.9 0 0 0 0 21.56l7.98-6.19Z"
                    transform="translate(0 1)"
                  />

                  <path
                    fill="#34A853"
                    d="M24 48c6.47 0 11.91-2.13 15.88-5.79l-7.56-5.87c-2.1 1.41-4.78 2.25-8.32 2.25-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"
                    transform="translate(0 -2)"
                  />
                </svg>
                Google
              </button>

              {/* GitHub Button */}
              <button
                type="button"
                className="flex h-[42px] items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] text-[13px] font-medium text-[var(--heading)] transition duration-300 hover:border-[var(--primary)] hover:bg-[var(--light-beige)]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-[19px] w-[19px] shrink-0 fill-[var(--heading)]"
                  aria-hidden="true"
                >
                  <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.71 2.63 1.22 3.27.93.1-.72.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.24-5.1 5.52.4.35.76 1.02.76 2.06V22c0 .29.2.63.77.53A11.1 11.1 0 0 0 12 .9Z" />
                </svg>
                GitHub
              </button>
            </div>
          </div>

          {/* Footer */}
          <div
            style={{
              width: "100%",
              marginTop: "18px",
              textAlign: "center",
              flexShrink: 0,
              transform: "translate(-12px, -26px)",
            }}
          >
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "10px",
                letterSpacing: "0.4px",
              }}
            >
              © 2026 SmartStock AI. All rights reserved.
            </p>
          </div>
        </section>

        {/* RIGHT PANEL - DESKTOP IMAGE */}
        <section className="relative hidden h-full min-h-0 overflow-hidden lg:block">
          <img
            src={bridalImage}
            alt="Elegant bridal fashion"
            className="absolute inset-0 h-full w-full object-cover object-[center_15%]"
          />

          {/* Image Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#292521]/65 via-transparent to-transparent" />

          {/* Soft Seamless Blend Between Form and Image */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10"
            style={{
              background:
                "linear-gradient(to right, #FFFFFF 0%, rgba(255,255,255,0.65) 25%, rgba(255,255,255,0.18) 65%, transparent 100%)",
            }}
          />

          {/* Logo on Image */}
          <div className="absolute right-[5%] top-[4%] z-10">
            <img
              src={logo}
              alt="SmartStock AI Logo"
              className="w-[clamp(160px,16vw,244px)] translate-x-5 object-contain"
            />
          </div>

          {/* Image Bottom Content */}
          <div className="absolute bottom-[8%] left-[7%] right-[7%] z-10">
            <h2 className="font-serif text-3xl italic tracking-wide text-[var(--primary)] xl:text-4xl">
              Elegance Meets Intelligence
            </h2>

            <div className="my-5 flex items-center gap-3">
              <div className="h-px w-12 bg-[var(--champagne)]" />
              <div className="h-1.5 w-1.5 rounded-full bg-[var(--champagne)]" />
              <div className="h-px w-12 bg-[var(--champagne)]" />
            </div>

            <p className="max-w-md text-sm leading-7 tracking-wide text-white/90 xl:text-base">
              A smarter way to manage your
              <br />
              bridal and evening wear collection.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
