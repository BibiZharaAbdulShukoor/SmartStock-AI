import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import logo from "../../assets/images/SmartStock-AI-Logo.png";

import {
  Mail,
  Send,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

export default function ForgotPasswordPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState({
    type: "",
    text: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [requestSaved, setRequestSaved] = useState(false);

  const validateEmail = (value) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    setMessage({ type: "", text: "" });
    setRequestSaved(false);

    if (!email.trim()) {
      setMessage({
        type: "error",
        text: "Please enter your email address.",
      });
      return;
    }

    if (!validateEmail(email)) {
      setMessage({
        type: "error",
        text: "Please enter a valid email address.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const resetRequest = {
        email: email.trim().toLowerCase(),
        requestedAt: new Date().toISOString(),
        status: "pending",
      };

      localStorage.setItem(
        "passwordResetRequest",
        JSON.stringify(resetRequest),
      );

      const savedRequest = JSON.parse(
        localStorage.getItem("passwordResetRequest"),
      );

      if (
        savedRequest &&
        savedRequest.email === resetRequest.email &&
        savedRequest.status === "pending"
      ) {
        setRequestSaved(true);

        setMessage({
          type: "success",
          text: "Your password reset request has been saved successfully.",
        });
      } else {
        throw new Error("Request could not be verified.");
      }
    } catch (error) {
      setMessage({
        type: "error",
        text: "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleContinue = () => {
    try {
      const savedRequest = JSON.parse(
        localStorage.getItem("passwordResetRequest"),
      );

      if (
        savedRequest &&
        savedRequest.email &&
        savedRequest.status === "pending"
      ) {
        navigate("/reset-password");
      } else {
        setMessage({
          type: "error",
          text: "Please submit your email first.",
        });
      }
    } catch (error) {
      setMessage({
        type: "error",
        text: "Unable to read your reset request.",
      });
    }
  };

  return (
    <main className="forgot-page relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-[var(--background)] px-4 py-8 sm:px-6">
      <style>{`
        @keyframes forgotFadeUp {
          from {
            opacity: 0;
            transform: translateY(35px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes forgotFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes forgotFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        @keyframes forgotFloatSlow {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-15px) rotate(5deg);
          }
        }

        @keyframes forgotPulse {
          0%, 100% {
            opacity: 0.25;
            transform: scale(1);
          }
          50% {
            opacity: 0.55;
            transform: scale(1.12);
          }
        }

        @keyframes forgotShine {
          0% {
            transform: translateX(-150%) rotate(25deg);
          }
          100% {
            transform: translateX(250%) rotate(25deg);
          }
        }

        @keyframes forgotGlow {
          0%, 100% {
            box-shadow: 0 10px 40px rgba(95,111,92,0.06);
          }
          50% {
            box-shadow: 0 15px 55px rgba(95,111,92,0.15);
          }
        }

        .forgot-card-animation {
          animation:
            forgotFadeUp 0.9s ease-out both,
            forgotGlow 5s ease-in-out 1s infinite;
        }

        .forgot-logo-animation {
          animation: forgotFloat 5s ease-in-out infinite;
        }

        .forgot-decoration {
          animation: forgotPulse 7s ease-in-out infinite;
        }

        .forgot-decoration-slow {
          animation: forgotFloatSlow 8s ease-in-out infinite;
        }

        .forgot-form-animation {
          animation: forgotFadeUp 0.8s ease-out 0.3s both;
        }

        .forgot-shine {
          position: relative;
          overflow: hidden;
          isolation: isolate;
        }

        .forgot-shine::after {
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

        .forgot-shine:hover::after {
          animation: forgotShine 0.9s ease;
        }

        .forgot-input {
          transition: all 0.3s ease !important;
        }

        .forgot-input:focus {
          border-color: var(--primary) !important;
          box-shadow: 0 0 0 4px color-mix(
            in srgb,
            var(--primary) 13%,
            transparent
          ) !important;
          background: var(--surface) !important;
        }

        @media (prefers-reduced-motion: reduce) {
          .forgot-page *,
          .forgot-page *::before,
          .forgot-page *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      {/* BACKGROUND DECORATIONS */}

      <div className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-[var(--light-beige)] opacity-50 blur-3xl forgot-decoration" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-[var(--soft-gold)] opacity-30 blur-3xl forgot-decoration-slow" />

      <div className="pointer-events-none absolute left-[10%] top-[20%] hidden h-3 w-3 rounded-full bg-[var(--champagne)] opacity-50 sm:block forgot-decoration" />

      <div className="pointer-events-none absolute bottom-[20%] right-[12%] hidden h-2 w-2 rounded-full bg-[var(--primary)] opacity-40 sm:block forgot-decoration-slow" />

      {/* MAIN CARD */}

      <div className="forgot-card-animation relative mx-auto flex w-full max-w-[540px] flex-col overflow-hidden rounded-[30px] border border-[var(--border)] bg-[var(--surface)] px-5 py-8 shadow-[var(--shadow)] sm:px-10 sm:py-10 lg:rounded-[36px] lg:px-12 lg:py-11">
        <div className="absolute left-1/2 top-0 h-[3px] w-24 -translate-x-1/2 rounded-full bg-[var(--champagne)]" />

        {/* BACK TO LOGIN - TOP BUTTON */}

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

        {/* FORM CONTENT */}

        <div className="mx-auto flex w-full max-w-[400px] flex-col items-center gap-7">
          {/* LOGO AND HEADING */}

          <div className="flex w-full flex-col items-center text-center">
            <div className="forgot-logo-animation relative">
              <div className="absolute inset-0 rounded-full bg-[var(--light-beige)] opacity-50 blur-2xl" />

              <img
                src={logo}
                alt="SmartStock AI Logo"
                className="relative mb-4 h-[85px] w-[190px] object-contain"
              />
            </div>

            <div className="mb-3 flex items-center gap-3">
              <div className="h-px w-8 bg-[var(--champagne)]" />

              <span className="text-[10px] font-semibold uppercase tracking-[3px] text-[var(--primary)]">
                SmartStock AI
              </span>

              <div className="h-px w-8 bg-[var(--champagne)]" />
            </div>

            <h1 className="font-serif text-[32px] font-medium leading-tight tracking-wide sm:text-[36px]">
              <span className="text-[var(--primary)]">Forgot Your</span>

              <br />

              <span className="text-[var(--heading)]">Password?</span>
            </h1>

            <p className="mt-2 text-sm leading-relaxed tracking-wide text-[var(--text-secondary)]">
              Enter your email address to continue
              <br className="hidden sm:block" />
              with password recovery.
            </p>

            <div className="mt-5 flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--background)] px-4 py-2">
              <ShieldCheck size={14} className="text-[var(--champagne)]" />

              <span className="text-[10px] tracking-wide text-[var(--text-secondary)]">
                Secure Account Recovery
              </span>

              <Sparkles size={13} className="text-[var(--champagne)]" />
            </div>
          </div>

          {/* FORGOT PASSWORD FORM */}

          <form
            onSubmit={handleSubmit}
            className="forgot-form-animation flex w-full flex-col gap-4"
          >
            <div className="relative w-full">
              <Mail
                size={21}
                strokeWidth={1.7}
                className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] transition-colors duration-300"
              />

              <input
                type="email"
                inputMode="email"
                autoComplete="email"
                dir="ltr"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setMessage({
                    type: "",
                    text: "",
                  });
                  setRequestSaved(false);
                }}
                placeholder="Email Address"
                style={{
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
                }}
                className="forgot-input"
              />
            </div>

            {/* VALIDATION MESSAGE */}

            {message.text && (
              <div
                role="alert"
                className="flex animate-[forgotFadeUp_0.4s_ease-out] items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-3 text-xs text-[var(--heading)]"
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

            {/* SEND RESET LINK */}

            <button
              type="submit"
              disabled={isSubmitting}
              className="forgot-shine group mt-1 flex h-[52px] w-full items-center justify-center gap-3 rounded-full bg-[var(--primary)] text-[13px] font-semibold tracking-[1px] text-white shadow-[var(--shadow)] transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--primary-hover)] hover:shadow-xl active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span>{isSubmitting ? "Processing..." : "Send Reset Link"}</span>

              {!isSubmitting && (
                <Send
                  size={18}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              )}
            </button>

            {/* CONTINUE TO RESET PASSWORD */}

            {requestSaved && (
              <button
                type="button"
                onClick={handleContinue}
                className="group flex h-[48px] w-full animate-[forgotFadeUp_0.5s_ease-out] items-center justify-center gap-3 rounded-full border border-[var(--primary)] bg-[var(--background)] text-[13px] font-medium text-[var(--primary)] transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--light-beige)] hover:shadow-md"
              >
                <span>Continue to Reset Password</span>

                <ArrowRight
                  size={17}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
            )}
          </form>

          {/* BACK TO LOGIN - BOTTOM BUTTON */}

          <Link
            to="/login"
            className="group flex h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--background)] text-[13px] font-medium text-[var(--text-secondary)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--primary)] hover:bg-[var(--light-beige)] hover:text-[var(--primary-hover)]"
          >
            <ArrowLeft
              size={17}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />

            <span>Back to Login</span>
          </Link>
        </div>

        {/* FOOTER */}

        <div className="mt-8 w-full border-t border-[var(--border)] pt-5 text-center">
          <p className="text-[10px] tracking-[0.5px] text-[var(--text-secondary)]">
            © 2026 SmartStock AI. All rights reserved.
          </p>
        </div>
      </div>
    </main>
  );
}
