import { useState, useEffect } from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  UserRound,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { auth, db } from "../../firebase/firebase";
import logo from "../../assets/images/SmartStock-AI-Logo.png";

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

export default function SignUpPage() {
  const navigate = useNavigate();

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

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  const inputStyle = {
    width: "100%",
    height: "52px",
    paddingLeft: "58px",
    paddingRight: "52px",
    border: "1px solid var(--border)",
    borderRadius: "15px",
    background: "var(--background)",
    color: "var(--heading)",
    fontSize: "14px",
    textAlign: "left",
    outline: "none",
    transition: "all 0.3s ease",
  };

  // Common email domain typos
  const incorrectDomains = {
    // Gmail
    "gmal.com": "gmail.com",
    "gmil.com": "gmail.com",
    "gmali.com": "gmail.com",
    "gmai.com": "gmail.com",
    "gmail.con": "gmail.com",
    "gmail.co": "gmail.com",
    "gmail.om": "gmail.com",
    "gmail.cm": "gmail.com",
    "gmail.coom": "gmail.com",
    "gmail.comm": "gmail.com",

    // Outlook
    "outlok.com": "outlook.com",
    "outloo.com": "outlook.com",
    "outlook.con": "outlook.com",
    "outlook.co": "outlook.com",
    "outlook.cm": "outlook.com",

    // Yahoo
    "yaho.com": "yahoo.com",
    "yahoo.con": "yahoo.com",
    "yahoo.co": "yahoo.com",
    "yahho.com": "yahoo.com",
    "yhoo.com": "yahoo.com",
  };

  // Validate email and check common domain typos.
  const validateEmail = (value) => {
    const normalizedEmail = value.trim().toLowerCase();

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!emailRegex.test(normalizedEmail)) {
      return {
        valid: false,
        message: "Please enter a valid email address.",
      };
    }

    const domain = normalizedEmail.split("@")[1];

    if (incorrectDomains[domain]) {
      return {
        valid: false,
        message: `Invalid email domain. Did you mean ${incorrectDomains[domain]}?`,
      };
    }

    if (
      domain.startsWith(".") ||
      domain.endsWith(".") ||
      domain.includes("..")
    ) {
      return {
        valid: false,
        message: "Please enter a valid email domain.",
      };
    }

    return {
      valid: true,
      message: "",
    };
  };

  // Password strength validation
  const passwordIsStrong = (value) =>
    value.length >= 8 &&
    /[a-z]/.test(value) &&
    /[A-Z]/.test(value) &&
    /[0-9]/.test(value) &&
    /[^A-Za-z0-9]/.test(value);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading) return;

    setMessage({ type: "", text: "" });

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedName = fullName.trim();

    // Full name validation
    if (normalizedName.length < 2) {
      setMessage({
        type: "error",
        text: "Please enter your full name.",
      });
      return;
    }

    // Email validation
    const emailValidation = validateEmail(normalizedEmail);

    if (!emailValidation.valid) {
      setMessage({
        type: "error",
        text: emailValidation.message,
      });
      return;
    }

    // Password validation
    if (!passwordIsStrong(password)) {
      setMessage({
        type: "error",
        text: "Password must be at least 8 characters and include uppercase, lowercase, a number, and a special character.",
      });
      return;
    }

    // Confirm password validation
    if (password !== confirmPassword) {
      setMessage({
        type: "error",
        text: "Passwords do not match.",
      });
      return;
    }

    setLoading(true);

    try {
      // Create Firebase Authentication account
      const credential = await createUserWithEmailAndPassword(
        auth,
        normalizedEmail,
        password,
      );

      // Update Firebase display name
      await updateProfile(credential.user, {
        displayName: normalizedName,
      });

      // Create Firestore user profile
      // Public users always receive the least-privileged role.
      await setDoc(doc(db, "users", credential.user.uid), {
        uid: credential.user.uid,
        fullName: normalizedName,
        email: normalizedEmail,
        role: "user",
        status: "active",
        createdAt: serverTimestamp(),
      });

      setMessage({
        type: "success",
        text: "Your account was created successfully. Redirecting...",
      });

      window.setTimeout(() => {
        navigate("/user/coming-soon", { replace: true });
      }, 700);
    } catch (error) {
      console.error("Signup error:", error);

      const errorMessages = {
        "auth/email-already-in-use":
          "This email address already has an account. Please log in.",

        "auth/invalid-email": "Please enter a valid email address.",

        "auth/weak-password": "Please choose a stronger password.",

        "auth/too-many-requests": "Too many attempts. Please try again later.",

        "auth/network-request-failed":
          "Network error. Check your internet connection.",

        "auth/operation-not-allowed":
          "Email and password registration is not enabled in Firebase.",

        "permission-denied":
          "Your account was created, but its profile could not be saved. Please contact support.",

        "firestore/permission-denied":
          "Your account was created, but its profile could not be saved. Please contact support.",
      };

      setMessage({
        type: "error",
        text: errorMessages[error.code] || "Sign up failed. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="signup-page relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-[var(--background)] px-4 py-8 sm:px-6">
      <style>{`
        @keyframes signupFadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes signupFloat {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-9px); }
        }

        @keyframes signupPulse {
          0%,100% { opacity:.25; transform:scale(1); }
          50% { opacity:.55; transform:scale(1.12); }
        }

        .signup-card {
          animation: signupFadeUp .8s ease-out both;
        }

        .signup-logo {
          animation: signupFloat 5s ease-in-out infinite;
        }

        .signup-decoration {
          animation: signupPulse 7s ease-in-out infinite;
        }

        .signup-input {
          transition: all .3s ease !important;
        }

        .signup-input:focus {
          border-color:var(--primary) !important;
          box-shadow:0 0 0 4px color-mix(in srgb,var(--primary) 13%,transparent) !important;
          background:var(--surface) !important;
        }

        @media (prefers-reduced-motion: reduce) {
          .signup-page *,
          .signup-page *::before,
          .signup-page *::after {
            animation-duration:.01ms !important;
            animation-iteration-count:1 !important;
            transition-duration:.01ms !important;
          }
        }
      `}</style>

      <div className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-[var(--light-beige)] opacity-50 blur-3xl signup-decoration" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-[var(--soft-gold)] opacity-30 blur-3xl signup-decoration" />

      <div className="signup-card relative mx-auto flex w-full max-w-[540px] flex-col overflow-hidden rounded-[30px] border border-[var(--border)] bg-[var(--surface)] px-5 py-8 shadow-[var(--shadow)] sm:px-10 sm:py-10 lg:rounded-[36px] lg:px-12 lg:py-11">
        <div className="absolute left-1/2 top-0 h-[3px] w-24 -translate-x-1/2 rounded-full bg-[var(--champagne)]" />

        <div className="mb-5 flex w-full justify-start">
          <Link
            to="/login"
            className="group inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--background)] px-4 py-2 text-[12px] font-medium text-[var(--text-secondary)] transition-all duration-300 hover:-translate-x-1 hover:border-[var(--primary)] hover:bg-[var(--light-beige)] hover:text-[var(--primary-hover)]"
          >
            <ArrowLeft
              size={16}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
            <span>Back to Login</span>
          </Link>
        </div>

        <div className="mx-auto flex w-full max-w-[400px] flex-col items-center gap-6">
          <div className="flex w-full flex-col items-center text-center">
            <div className="signup-logo relative">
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
              Create Account
            </h1>

            <p className="mt-2 text-sm tracking-wide text-[var(--text-secondary)]">
              Sign up to get started with SmartStock AI
            </p>

            <div className="mt-5 flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--background)] px-4 py-2">
              <ShieldCheck size={14} className="text-[var(--champagne)]" />

              <span className="text-[10px] tracking-wide text-[var(--text-secondary)]">
                Secure Account Registration
              </span>

              <Sparkles size={13} className="text-[var(--champagne)]" />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex w-full flex-col gap-4">
            {/* Full Name */}
            <div className="relative w-full">
              <UserRound
                size={21}
                className="absolute left-5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
              />

              <input
                type="text"
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Full Name"
                style={inputStyle}
                className="signup-input"
                required
              />
            </div>

            {/* Email */}
            <div className="relative w-full">
              <Mail
                size={21}
                className="absolute left-5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
              />

              <input
                type="email"
                inputMode="email"
                autoComplete="email"
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                style={inputStyle}
                className="signup-input"
                required
              />
            </div>

            {/* Password */}
            <div className="relative w-full">
              <Lock
                size={21}
                className="absolute left-5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
              />

              <input
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                dir="ltr"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create Password"
                style={inputStyle}
                className="signup-input"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] transition hover:text-[var(--primary)]"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={21} /> : <Eye size={21} />}
              </button>
            </div>

            {/* Confirm Password */}
            <div className="relative w-full">
              <Lock
                size={21}
                className="absolute left-5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
              />

              <input
                type={showConfirm ? "text" : "password"}
                autoComplete="new-password"
                dir="ltr"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm Password"
                style={inputStyle}
                className="signup-input"
                required
              />

              <button
                type="button"
                onClick={() => setShowConfirm((value) => !value)}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] transition hover:text-[var(--primary)]"
                aria-label={showConfirm ? "Hide password" : "Show password"}
              >
                {showConfirm ? <EyeOff size={21} /> : <Eye size={21} />}
              </button>
            </div>

            {/* Password Requirements */}
            <div className="rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-3 text-[11px] leading-5 text-[var(--text-secondary)]">
              Password must be at least 8 characters and include an uppercase
              letter, lowercase letter, number, and special character.
            </div>

            {/* Message */}
            {message.text && (
              <div
                className="flex animate-[signupFadeUp_.4s_ease-out] items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-3 text-xs text-[var(--heading)]"
                style={{
                  borderColor:
                    message.type === "success"
                      ? "color-mix(in srgb,#22c55e 40%,var(--border))"
                      : "color-mix(in srgb,#ef4444 40%,var(--border))",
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

            {/* Sign Up Button */}
            <button
              type="submit"
              disabled={loading}
              className="group mt-1 flex h-[52px] w-full items-center justify-center gap-3 rounded-full bg-[var(--primary)] text-[13px] font-semibold tracking-[1px] text-white shadow-[var(--shadow)] transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--primary-hover)] hover:shadow-xl active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span>{loading ? "Creating Account..." : "Sign Up"}</span>

              {!loading && (
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-2"
                />
              )}
            </button>
          </form>
        </div>

        {/* Footer */}
        <div className="mt-8 w-full border-t border-[var(--border)] pt-5 text-center">
          <p className="mb-4 text-[12px] text-[var(--text-secondary)]">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-[var(--primary)] transition-colors hover:text-[var(--primary-hover)] hover:underline"
            >
              Login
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
