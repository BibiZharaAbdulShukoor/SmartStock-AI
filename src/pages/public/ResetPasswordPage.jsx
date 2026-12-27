import { useState } from "react";
import { Link } from "react-router-dom";

import {
  LockKeyhole,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  ArrowLeft,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

const MIN_PASSWORD_LENGTH = 8;

/* ---------- Password Validation ---------- */
function getStrength(password) {
  const rules = [
    {
      ok: password.length >= MIN_PASSWORD_LENGTH,
      text: `at least ${MIN_PASSWORD_LENGTH} characters`,
    },
    {
      ok: /[A-Z]/.test(password),
      text: "an uppercase letter",
    },
    {
      ok: /[a-z]/.test(password),
      text: "a lowercase letter",
    },
    {
      ok: /[0-9]/.test(password),
      text: "a number",
    },
  ];

  const missing = rules.filter((rule) => !rule.ok).map((rule) => rule.text);

  const metCount = rules.length - missing.length;

  return {
    missing,
    metCount,
    isStrong: missing.length === 0,
  };
}

/* ---------- Join Missing Requirements ---------- */
function joinList(items) {
  if (items.length <= 1) {
    return items.join("");
  }

  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

/* ---------- Password Field ---------- */
function PasswordField({
  id,
  label,
  placeholder,
  value,
  onChange,
  invalid,
  children,
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="w-full">
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-semibold text-[var(--heading)] sm:text-base"
      >
        {label}
      </label>

      <div
        className={`flex h-[58px] items-center gap-3 rounded-full border bg-[var(--surface)] px-5 transition-all duration-300 focus-within:ring-4 ${
          invalid
            ? "border-[#b3261e] focus-within:ring-[#b3261e]/10"
            : "border-[var(--border)] focus-within:border-[var(--primary)] focus-within:ring-[var(--primary)]/10"
        }`}
      >
        <LockKeyhole
          size={20}
          className="shrink-0 text-[var(--text-secondary)] transition-colors duration-300"
        />

        <input
          id={id}
          name={id}
          type={visible ? "text" : "password"}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          autoComplete="new-password"
          aria-invalid={invalid}
          className="min-w-0 flex-1 bg-transparent text-sm text-[var(--heading)] outline-none placeholder:text-[var(--text-secondary)] sm:text-base"
        />

        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="cursor-pointer text-[var(--primary)] transition-all duration-300 hover:scale-110 hover:text-[var(--primary-hover)]"
        >
          {visible ? <Eye size={20} /> : <EyeOff size={20} />}
        </button>
      </div>

      {children}
    </div>
  );
}

/* ---------- Main Reset Password Page ---------- */
export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [success, setSuccess] = useState(false);

  /* ---------- Password Status ---------- */
  const strength = getStrength(password);

  const showMeter = password.length > 0;

  const passwordsMismatch = confirm.length > 0 && password !== confirm;

  const passwordsMatch = confirm.length > 0 && password === confirm;

  /* ---------- Handle Password Input ---------- */
  const handlePasswordChange = (e) => {
    setPassword(e.target.value);

    setErrors((prev) => ({
      ...prev,
      password: "",
      confirm:
        confirm.length > 0 && e.target.value !== confirm
          ? "Passwords do not match!"
          : "",
    }));
  };

  /* ---------- Handle Confirm Password ---------- */
  const handleConfirmChange = (e) => {
    setConfirm(e.target.value);

    setErrors((prev) => ({
      ...prev,
      confirm: "",
    }));
  };

  /* ---------- Submit Form ---------- */
  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);

    const newErrors = {};

    if (!password) {
      newErrors.password = "New password is required.";
    } else if (!strength.isStrong) {
      newErrors.password = "Please meet all password requirements.";
    }

    if (!confirm) {
      newErrors.confirm = "Please confirm your new password.";
    } else if (password !== confirm) {
      newErrors.confirm = "Passwords do not match!";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0 || !strength.isStrong) {
      return;
    }

    /*
      Frontend demonstration only.
      Connect Firebase Authentication or your backend/API
      here to actually change the password.
    */

    setSuccess(true);

    setPassword("");
    setConfirm("");
  };

  /* ---------- Error States ---------- */
  const passwordInvalid =
    Boolean(errors.password) || (submitted && !strength.isStrong);

  const confirmInvalid = Boolean(errors.confirm) || passwordsMismatch;

  /* ---------- Password Strength Bar ---------- */
  const barColor = strength.isStrong ? "var(--primary)" : "#b3261e";

  const barWidth = strength.isStrong
    ? 100
    : Math.max(10, (strength.metCount / 4) * 100);

  return (
    <main className="reset-page relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-[var(--background)] px-4 py-8 font-['Poppins',sans-serif] text-[var(--heading)] transition-colors duration-300 sm:px-6">
      {/* ================= LUXURY ANIMATIONS ================= */}

      <style>{`
        @keyframes resetFadeUp {
          from {
            opacity: 0;
            transform: translateY(35px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes resetFadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes resetFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes resetFloatSlow {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-15px) rotate(5deg);
          }
        }

        @keyframes resetPulse {
          0%, 100% {
            opacity: 0.2;
            transform: scale(1);
          }
          50% {
            opacity: 0.55;
            transform: scale(1.15);
          }
        }

        @keyframes resetGlow {
          0%, 100% {
            box-shadow: 0 10px 40px rgba(95,111,92,0.06);
          }
          50% {
            box-shadow: 0 15px 55px rgba(95,111,92,0.15);
          }
        }

        @keyframes resetShine {
          0% {
            transform: translateX(-150%) rotate(25deg);
          }
          100% {
            transform: translateX(250%) rotate(25deg);
          }
        }

        @keyframes resetSuccess {
          0% {
            opacity: 0;
            transform: scale(0.85) translateY(15px);
          }
          70% {
            transform: scale(1.03);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .reset-card-animation {
          animation:
            resetFadeUp 0.9s ease-out both,
            resetGlow 5s ease-in-out 1s infinite;
        }

        .reset-icon-animation {
          animation: resetFloat 5s ease-in-out infinite;
        }

        .reset-decoration {
          animation: resetPulse 7s ease-in-out infinite;
        }

        .reset-decoration-slow {
          animation: resetFloatSlow 8s ease-in-out infinite;
        }

        .reset-content-animation {
          animation: resetFadeUp 0.8s ease-out 0.25s both;
        }

        .reset-success-animation {
          animation: resetSuccess 0.6s ease-out both;
        }

        .reset-shine {
          position: relative;
          overflow: hidden;
          isolation: isolate;
        }

        .reset-shine::after {
          content: "";
          position: absolute;
          top: -50%;
          left: 0;
          width: 35%;
          height: 200%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255,255,255,0.22),
            transparent
          );
          transform: translateX(-150%) rotate(25deg);
          pointer-events: none;
        }

        .reset-shine:hover::after {
          animation: resetShine 0.9s ease;
        }

        .reset-page button,
        .reset-page a {
          -webkit-tap-highlight-color: transparent;
        }

        @media (prefers-reduced-motion: reduce) {
          .reset-page *,
          .reset-page *::before,
          .reset-page *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      {/* ================= BACKGROUND DECORATIONS ================= */}

      <div className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-[var(--light-beige)] opacity-50 blur-3xl reset-decoration" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-[var(--soft-gold)] opacity-30 blur-3xl reset-decoration-slow" />

      <div className="pointer-events-none absolute left-[10%] top-[20%] hidden h-3 w-3 rounded-full bg-[var(--champagne)] opacity-50 sm:block reset-decoration" />

      <div className="pointer-events-none absolute bottom-[20%] right-[12%] hidden h-2 w-2 rounded-full bg-[var(--primary)] opacity-40 sm:block reset-decoration-slow" />

      <div className="pointer-events-none absolute right-[15%] top-[35%] hidden text-[var(--champagne)] opacity-30 sm:block reset-decoration-slow">
        <Sparkles size={28} />
      </div>

      {/* ================= MAIN CONTAINER ================= */}

      <div className="relative z-10 w-full max-w-[560px]">
        {/* ================= BACK TO LOGIN ================= */}

        <div className="mb-5 reset-content-animation">
          <Link
            to="/login"
            className="group inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] shadow-sm transition-all duration-300 hover:-translate-x-1 hover:border-[var(--primary)] hover:bg-[var(--light-beige)] hover:text-[var(--primary-hover)]"
          >
            <ArrowLeft
              size={17}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
            Back to Login
          </Link>
        </div>

        {/* ================= RESET PASSWORD CARD ================= */}

        <div className="reset-card-animation relative overflow-hidden rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow)] transition-colors duration-300 sm:rounded-[32px] sm:p-9">
          {/* Decorative Top Line */}

          <div className="absolute left-1/2 top-0 h-[3px] w-24 -translate-x-1/2 rounded-full bg-[var(--champagne)]" />

          {/* ================= HEADING ================= */}

          <div className="reset-content-animation mb-8 flex flex-col items-center text-center">
            {/* Animated Icon */}

            <div className="reset-icon-animation relative mb-5">
              <div className="absolute inset-0 rounded-full bg-[var(--light-beige)] opacity-70 blur-2xl" />

              <div className="relative flex h-20 w-20 items-center justify-center rounded-[25px] border border-[var(--border)] bg-[var(--light-beige)] text-[var(--primary)] shadow-sm sm:h-24 sm:w-24">
                {success ? (
                  <CheckCircle2 size={40} strokeWidth={1.5} />
                ) : (
                  <LockKeyhole size={40} strokeWidth={1.5} />
                )}
              </div>
            </div>

            {/* Brand Label */}

            <div className="mb-3 flex items-center gap-3">
              <div className="h-px w-8 bg-[var(--champagne)]" />

              <span className="text-[10px] font-semibold uppercase tracking-[3px] text-[var(--primary)]">
                SmartStock AI
              </span>

              <div className="h-px w-8 bg-[var(--champagne)]" />
            </div>

            {/* Heading */}

            <h1 className="font-['Playfair_Display',serif] text-3xl font-semibold tracking-wide text-[var(--heading)] sm:text-4xl">
              {success ? (
                <>
                  <span className="text-[var(--primary)]">Password</span>{" "}
                  Changed
                </>
              ) : (
                <>
                  <span className="text-[var(--primary)]">Reset</span> Password
                </>
              )}
            </h1>

            <p className="mt-3 max-w-[390px] text-sm leading-6 tracking-wide text-[var(--text-secondary)]">
              {success
                ? "You can now log in with your new password."
                : "Create a new password for your SmartStock AI account."}
            </p>

            {/* Security Label */}

            <div className="mt-5 flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--background)] px-4 py-2">
              <ShieldCheck size={15} className="text-[var(--champagne)]" />

              <span className="text-[10px] tracking-wide text-[var(--text-secondary)]">
                Secure Password Recovery
              </span>

              <Sparkles size={13} className="text-[var(--champagne)]" />
            </div>
          </div>

          {/* ================= SUCCESS MESSAGE ================= */}

          {success ? (
            <div className="reset-success-animation flex flex-col gap-6">
              <div
                role="status"
                className="flex items-start gap-3 rounded-2xl border border-[var(--primary)]/30 bg-[var(--light-beige)] p-5 text-sm leading-6 text-[var(--primary)]"
              >
                <CheckCircle2 size={23} className="mt-0.5 shrink-0" />

                <span>Your password has been changed successfully!</span>
              </div>

              <Link
                to="/login"
                className="reset-shine group primary-button flex h-[56px] w-full items-center justify-center gap-3 rounded-full text-base font-semibold transition-all duration-300 hover:-translate-y-1 hover:opacity-90 hover:shadow-xl"
              >
                Go to Login
                <ArrowLeft
                  size={19}
                  className="transition-transform duration-300 group-hover:-translate-x-1"
                />
              </Link>
            </div>
          ) : (
            /* ================= RESET PASSWORD FORM ================= */

            <form
              onSubmit={handleSubmit}
              noValidate
              className="reset-content-animation flex flex-col gap-6"
            >
              {/* NEW PASSWORD */}

              <PasswordField
                id="newPassword"
                label="New Password"
                placeholder="Enter your new password"
                value={password}
                onChange={handlePasswordChange}
                invalid={passwordInvalid}
              >
                {/* PASSWORD STRENGTH METER */}

                {showMeter && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-3 animate-[resetFadeUp_0.4s_ease-out]"
                  >
                    <div className="h-1.5 overflow-hidden rounded-full bg-[var(--light-beige)]">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${barWidth}%`,
                          backgroundColor: barColor,
                        }}
                      />
                    </div>

                    <p
                      className="mt-2 flex items-start gap-2 text-xs font-medium leading-5 sm:text-sm"
                      style={{ color: barColor }}
                    >
                      {strength.isStrong ? (
                        <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
                      ) : (
                        <XCircle size={17} className="mt-0.5 shrink-0" />
                      )}

                      <span>
                        {strength.isStrong
                          ? "Strong password. You are good to go."
                          : `Weak password. Add ${joinList(strength.missing)}.`}
                      </span>
                    </p>
                  </div>
                )}

                {/* PASSWORD ERROR */}

                {errors.password && (
                  <p className="mt-2 animate-[resetFadeIn_0.3s_ease-out] text-xs text-[#b3261e] sm:text-sm">
                    {errors.password}
                  </p>
                )}
              </PasswordField>

              {/* CONFIRM PASSWORD */}

              <PasswordField
                id="confirmPassword"
                label="Confirm Password"
                placeholder="Confirm your new password"
                value={confirm}
                onChange={handleConfirmChange}
                invalid={confirmInvalid}
              >
                {/* PASSWORD MISMATCH */}

                {confirmInvalid && (
                  <p className="mt-2 flex animate-[resetFadeIn_0.3s_ease-out] items-center gap-2 text-xs text-[#b3261e] sm:text-sm">
                    <XCircle size={16} />

                    {errors.confirm || "Passwords do not match!"}
                  </p>
                )}

                {/* PASSWORD MATCH */}

                {passwordsMatch && !confirmInvalid && (
                  <p className="mt-2 flex animate-[resetFadeIn_0.3s_ease-out] items-center gap-2 text-xs text-[var(--primary)] sm:text-sm">
                    <CheckCircle2 size={16} />
                    Passwords match.
                  </p>
                )}
              </PasswordField>

              {/* CHANGE PASSWORD BUTTON */}

              <button
                type="submit"
                className="reset-shine group primary-button mt-2 flex h-[56px] w-full cursor-pointer items-center justify-center gap-3 rounded-full text-base font-semibold shadow-[var(--shadow)] transition-all duration-300 hover:-translate-y-1 hover:opacity-90 hover:shadow-xl active:translate-y-0"
              >
                Change Password
                <ArrowLeft
                  size={19}
                  className="transition-transform duration-300 group-hover:-translate-x-1"
                />
              </button>
            </form>
          )}

          {/* ================= FOOTER ================= */}

          <div className="mt-8 border-t border-[var(--border)] pt-6 text-center">
            <p className="text-sm text-[var(--text-secondary)]">
              Remembered your password?{" "}
              <Link
                to="/login"
                className="group inline-flex items-center gap-1 font-semibold text-[var(--primary)] transition-colors duration-300 hover:text-[var(--primary-hover)]"
              >
                <ArrowLeft
                  size={15}
                  className="transition-transform duration-300 group-hover:-translate-x-1"
                />
                Back to Login
              </Link>
            </p>
          </div>
        </div>

        {/* ================= BOTTOM TEXT ================= */}

        <p className="mt-6 text-center text-xs tracking-wide text-[var(--text-secondary)]">
          © {new Date().getFullYear()} SmartStock AI. All rights reserved.
        </p>
      </div>
    </main>
  );
}
