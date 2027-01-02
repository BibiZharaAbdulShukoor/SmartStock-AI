import { useState, useEffect } from "react";
import {
  browserSessionPersistence,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, authPersistence, db } from "../../firebase/firebase";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../assets/images/SmartStock-AI-Logo.png";

import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

const BRANDING_STORAGE_KEY = "smartstock_dashboard_branding";

const getSavedBranding = () => {
  try {
    const savedBranding = localStorage.getItem(BRANDING_STORAGE_KEY);

    return savedBranding
      ? JSON.parse(savedBranding)
      : {
          dashboardName: "SmartStock AI",
          dashboardLogo: "",
        };
  } catch {
    return {
      dashboardName: "SmartStock AI",
      dashboardLogo: "",
    };
  }
};

export default function LoginPage() {
  const navigate = useNavigate();

  // Dashboard Branding
  const [branding, setBranding] = useState(getSavedBranding);

  useEffect(() => {
    const updateBranding = () => {
      setBranding(getSavedBranding());
    };

    window.addEventListener("smartstock-branding-updated", updateBranding);
    window.addEventListener("storage", updateBranding);

    return () => {
      window.removeEventListener("smartstock-branding-updated", updateBranding);
      window.removeEventListener("storage", updateBranding);
    };
  }, []);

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
    transition: "color 0.3s ease",
  };

  const inputStyle = {
    width: "100%",
    height: "52px",
    paddingLeft: "58px",
    paddingRight: "20px",
    border: "1px solid var(--border)",
    borderRadius: "15px",
    background: "var(--background)",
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
      // Always use browser session persistence.
      await authPersistence;
      await setPersistence(auth, browserSessionPersistence);

      // Remove any old persistent application session.
      localStorage.removeItem("smartstock_current_user");

      const credential = await signInWithEmailAndPassword(
        auth,
        normalizedEmail,
        password,
      );

      // Role and account status are read from Firestore.
      const userRef = doc(db, "users", credential.user.uid);
      const userSnapshot = await getDoc(userRef);

      if (!userSnapshot.exists()) {
        await signOut(auth);

        sessionStorage.removeItem("smartstock_current_user");

        setMessage({
          type: "error",
          text: "Your account profile was not found. Please contact the administrator.",
        });

        return;
      }

      const profile = userSnapshot.data();

      const role = String(profile.role || "").toLowerCase();
      const status = String(profile.status || "").toLowerCase();

      if (status !== "active") {
        await signOut(auth);

        sessionStorage.removeItem("smartstock_current_user");

        setMessage({
          type: "error",
          text: "Your account is not active. Please contact the administrator.",
        });

        return;
      }

      if (!["admin", "manager", "staff", "user"].includes(role)) {
        await signOut(auth);

        sessionStorage.removeItem("smartstock_current_user");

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
        email: credential.user.email || profile.email || "",
        role,
        status,
      };

      // Save user only in sessionStorage.
      // This data will be cleared when the browser session ends.
      const userData = JSON.stringify(currentUser);

      sessionStorage.setItem("smartstock_current_user", userData);

      localStorage.removeItem("smartstock_current_user");

      setMessage({
        type: "success",
        text: `Login successful! Welcome, ${currentUser.name}.`,
      });

      window.setTimeout(() => {
        if (role === "staff") {
          navigate("/staff/dashboard", { replace: true });
        } else if (role === "user") {
          navigate("/user/coming-soon", { replace: true });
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
    <main className="login-page relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-[var(--background)] px-4 py-8 sm:px-6">
      {/* ================= LUXURY ANIMATIONS ================= */}

      <style>{`
        @keyframes loginFadeUp {
          from {
            opacity: 0;
            transform: translateY(35px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes loginFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes loginFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes loginFloatSlow {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-15px) rotate(5deg);
          }
        }

        @keyframes loginPulse {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.6;
            transform: scale(1.12);
          }
        }

        @keyframes loginShine {
          0% {
            transform: translateX(-150%) rotate(25deg);
          }
          100% {
            transform: translateX(250%) rotate(25deg);
          }
        }

        @keyframes loginGlow {
          0%, 100% {
            box-shadow: 0 10px 40px rgba(95,111,92,0.06);
          }
          50% {
            box-shadow: 0 15px 55px rgba(95,111,92,0.15);
          }
        }

        .login-card-animation {
          animation: loginFadeUp 0.9s ease-out both,
                     loginGlow 5s ease-in-out 1s infinite;
        }

        .login-logo-animation {
          animation: loginFloat 5s ease-in-out infinite;
        }

        .login-decoration {
          animation: loginPulse 7s ease-in-out infinite;
        }

        .login-decoration-slow {
          animation: loginFloatSlow 8s ease-in-out infinite;
        }

        .login-form-animation {
          animation: loginFadeUp 0.8s ease-out 0.3s both;
        }

        .login-shine {
          position: relative;
          overflow: hidden;
          isolation: isolate;
        }

        .login-shine::after {
          content: "";
          position: absolute;
          top: -50%;
          left: 0;
          width: 35%;
          height: 200%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255,255,255,0.2),
            transparent
          );
          transform: translateX(-150%) rotate(25deg);
          pointer-events: none;
        }

        .login-shine:hover::after {
          animation: loginShine 0.9s ease;
        }

        .login-input {
          transition: all 0.3s ease !important;
        }

        .login-input:focus {
          border-color: var(--primary) !important;
          box-shadow: 0 0 0 4px color-mix(
            in srgb,
            var(--primary) 13%,
            transparent
          ) !important;
          background: var(--surface) !important;
        }

        .login-input:focus + .login-input-decoration {
          color: var(--primary);
        }

        @media (prefers-reduced-motion: reduce) {
          .login-page *,
          .login-page *::before,
          .login-page *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      {/* ================= BACKGROUND DECORATIONS ================= */}

      <div className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-[var(--light-beige)] opacity-50 blur-3xl login-decoration" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-[var(--soft-gold)] opacity-30 blur-3xl login-decoration-slow" />

      <div className="pointer-events-none absolute left-[10%] top-[20%] hidden h-3 w-3 rounded-full bg-[var(--champagne)] opacity-50 sm:block login-decoration" />

      <div className="pointer-events-none absolute bottom-[20%] right-[12%] hidden h-2 w-2 rounded-full bg-[var(--primary)] opacity-40 sm:block login-decoration-slow" />

      {/* ================= MAIN LOGIN CARD ================= */}

      <div className="login-card-animation relative mx-auto flex w-full max-w-[540px] flex-col overflow-hidden rounded-[30px] border border-[var(--border)] bg-[var(--surface)] px-5 py-8 shadow-[var(--shadow)] sm:px-10 sm:py-10 lg:rounded-[36px] lg:px-12 lg:py-11">
        {/* Decorative Top Line */}

        <div className="absolute left-1/2 top-0 h-[3px] w-24 -translate-x-1/2 rounded-full bg-[var(--champagne)]" />

        {/* Back to Landing Page Button */}

        <div className="mb-5 flex w-full justify-start">
          <Link
            to="/"
            className="group inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--background)] px-4 py-2 text-[12px] font-medium text-[var(--text-secondary)] transition-all duration-300 hover:-translate-x-1 hover:border-[var(--primary)] hover:bg-[var(--light-beige)] hover:text-[var(--primary-hover)]"
          >
            <ArrowLeft
              size={16}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* ================= FORM CONTENT ================= */}

        <div className="mx-auto flex w-full max-w-[400px] flex-col items-center gap-7">
          {/* Logo and Welcome Section */}

          <div className="flex w-full flex-col items-center text-center">
            <div className="login-logo-animation relative">
              <div className="absolute inset-0 rounded-full bg-[var(--light-beige)] opacity-50 blur-2xl" />

              <img
                src={branding.dashboardLogo || logo}
                alt={`${branding.dashboardName || "SmartStock AI"} Logo`}
                className="relative mb-4 h-[85px] w-[190px] object-contain"
              />
            </div>

            <div className="mb-3 flex items-center gap-3">
              <div className="h-px w-8 bg-[var(--champagne)]" />

              <span className="text-[10px] font-semibold uppercase tracking-[3px] text-[var(--primary)]">
                {branding.dashboardName || "SmartStock AI"}
              </span>

              <div className="h-px w-8 bg-[var(--champagne)]" />
            </div>

            <h1 className="font-serif text-[32px] font-medium leading-tight tracking-wide text-[var(--heading)] sm:text-[36px]">
              Welcome Back!
            </h1>

            <p className="mt-2 text-sm tracking-wide text-[var(--text-secondary)]">
              Please Login to access your account
            </p>

            <div className="mt-5 flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--background)] px-4 py-2">
              <ShieldCheck size={14} className="text-[var(--champagne)]" />

              <span className="text-[10px] tracking-wide text-[var(--text-secondary)]">
                Secure Business Access
              </span>

              <Sparkles size={13} className="text-[var(--champagne)]" />
            </div>
          </div>

          {/* ================= LOGIN FORM ================= */}

          <form
            onSubmit={handleSubmit}
            className="login-form-animation flex w-full flex-col gap-4"
          >
            {/* Email Input */}

            <div style={inputWrapperStyle}>
              <Mail size={21} strokeWidth={1.7} style={inputIconStyle} />

              <input
                type="text"
                inputMode="email"
                autoComplete="email"
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                style={inputStyle}
                className="login-input"
              />
            </div>

            {/* Password Input */}

            <div style={inputWrapperStyle}>
              <Lock size={21} strokeWidth={1.7} style={inputIconStyle} />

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
                className="login-input"
              />

              {/* Show / Hide Password */}

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] transition duration-300 hover:scale-110 hover:text-[var(--primary-hover)]"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff size={21} strokeWidth={1.7} />
                ) : (
                  <Eye size={21} strokeWidth={1.7} />
                )}
              </button>
            </div>

            {/* Remember Me and Forgot Password */}

            <div className="flex w-full items-center justify-between gap-3 pt-1">
              <label className="flex cursor-pointer items-center gap-2 transition-colors duration-300 hover:text-[var(--primary)]">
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
                className="text-[13px] font-medium text-[var(--primary)] transition-all duration-300 hover:translate-x-1 hover:text-[var(--primary-hover)]"
              >
                Forgot Password?
              </Link>
            </div>

            {/* Validation Messages */}

            {message.text && (
              <div
                className="flex animate-[loginFadeUp_0.4s_ease-out] items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-3 text-xs text-[var(--heading)]"
                style={{
                  borderColor:
                    message.type === "success"
                      ? "color-mix(in srgb, #22c55e 40%, var(--border))"
                      : "color-mix(in srgb, #ef4444 40%, var(--border))",
                }}
              >
                {message.type === "success" ? (
                  <CheckCircle2 size={17} className="shrink-0 text-green-500" />
                ) : (
                  <AlertCircle size={17} className="shrink-0 text-red-500" />
                )}

                <span>{message.text}</span>
              </div>
            )}

            {/* Login Button */}

            <button
              type="submit"
              disabled={loading}
              className="login-shine group mt-1 flex h-[52px] w-full items-center justify-center gap-3 rounded-full bg-[var(--primary)] text-[13px] font-semibold tracking-[1px] text-white shadow-[var(--shadow)] transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--primary-hover)] hover:shadow-xl active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span>{loading ? "Signing In..." : "Login"}</span>

              {!loading && (
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-2"
                />
              )}
            </button>
          </form>
        </div>

        {/* ================= FOOTER ================= */}

        <div className="mt-8 w-full border-t border-[var(--border)] pt-5 text-center">
          <p className="mb-4 text-[12px] text-[var(--text-secondary)]">
            Don&apos;t have an account?{" "}
            <Link
              to="/signup"
              className="font-semibold text-[var(--primary)] transition-colors hover:text-[var(--primary-hover)] hover:underline"
            >
              Sign Up
            </Link>
          </p>

          <p className="text-[10px] tracking-[0.5px] text-[var(--text-secondary)]">
            © 2026 SmartStock AI. All rights reserved.
          </p>
        </div>
      </div>
    </main>
  );
}
