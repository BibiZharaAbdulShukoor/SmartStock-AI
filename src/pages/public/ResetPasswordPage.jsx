
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import bgImage from "../../assets/images/reset.png";

const BASE_W = 1930;
const BASE_H = 1200;

const MIN_PASSWORD_LENGTH = 8;

/* ---------- Small inline icons ---------- */
const paths = {
  lock: (
    <>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </>
  ),

  eye: (
    <>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),

  eyeOff: (
    <>
      <path d="M3 3l18 18" />
      <path d="M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7a9.7 9.7 0 0 0 4.4-1" />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    </>
  ),

  checkCircle: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12.5 2.8 2.8L16 9.5" />
    </>
  ),

  xCircle: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m9 9 6 6M15 9l-6 6" />
    </>
  ),

  chevronLeft: <path d="m15 6-6 6 6 6" />,
};

function Icon({ name, size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

/* ---------- Password validation ---------- */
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

  const missing = rules
    .filter((rule) => !rule.ok)
    .map((rule) => rule.text);

  const metCount = rules.length - missing.length;

  return {
    missing,
    metCount,
    isStrong: missing.length === 0,
  };
}

/* ---------- Join missing requirements ---------- */
function joinList(items) {
  if (items.length <= 1) {
    return items.join("");
  }

  return `${items.slice(0, -1).join(", ")} and ${
    items[items.length - 1]
  }`;
}

/* ---------- Password field ---------- */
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
    <div>
      <label
        htmlFor={id}
        className="mb-[8px] block text-[26px] font-semibold leading-[34px] text-[var(--heading)]"
      >
        {label}
      </label>

      <div
        className={`flex h-[80px] items-center gap-[16px] rounded-full border-[1.5px] bg-[var(--surface)] px-[32px] focus-within:ring-4 ${
          invalid
            ? "border-[#b3261e] focus-within:ring-[#b3261e]/20"
            : "border-[var(--border)] focus-within:border-[var(--primary)] focus-within:ring-[var(--primary)]/20"
        }`}
      >
        <span className="flex text-[var(--text-secondary)]">
          <Icon name="lock" size={28} />
        </span>

        <input
          id={id}
          name={id}
          type={visible ? "text" : "password"}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          autoComplete="new-password"
          aria-invalid={invalid}
          className="min-w-0 flex-1 bg-transparent text-[28px] text-[var(--heading)] outline-none placeholder:text-[var(--text-secondary)]"
        />

        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="flex cursor-pointer p-1 text-[var(--primary)]"
        >
          <Icon name={visible ? "eye" : "eyeOff"} size={30} />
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

  /* ---------- Responsive scaling ---------- */
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const update = () => {
      setScale(
        Math.min(
          (window.innerWidth - 32) / BASE_W,
          (window.innerHeight - 32) / BASE_H,
          1.4
        )
      );
    };

    update();

    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("resize", update);
    };
  }, []);

  /* ---------- Password status ---------- */
  const strength = getStrength(password);

  const showMeter = password.length > 0;

  const passwordsMismatch =
    confirm.length > 0 && password !== confirm;

  const passwordsMatch =
    confirm.length > 0 && password === confirm;

  /* ---------- Handle password input ---------- */
  const handlePasswordChange = (e) => {
    setPassword(e.target.value);

    setErrors((prev) => ({
      ...prev,
      password: "",
    }));
  };

  /* ---------- Handle confirm password ---------- */
  const handleConfirmChange = (e) => {
    setConfirm(e.target.value);

    setErrors((prev) => ({
      ...prev,
      confirm: "",
    }));
  };

  /* ---------- Submit form ---------- */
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

    if (
      Object.keys(newErrors).length > 0 ||
      !strength.isStrong
    ) {
      return;
    }

    /*
      Frontend demonstration only.
      Connect your backend/API here to actually change the password.
    */

    setSuccess(true);

    setPassword("");
    setConfirm("");
  };

  /* ---------- Error states ---------- */
  const passwordInvalid =
    Boolean(errors.password) ||
    (submitted && !strength.isStrong);

  const confirmInvalid =
    Boolean(errors.confirm) || passwordsMismatch;

  /* ---------- Password strength bar ---------- */
  const barColor = strength.isStrong
    ? "var(--primary)"
    : "#b3261e";

  const barWidth = strength.isStrong
    ? 100
    : Math.max(10, (strength.metCount / 4) * 100);

  return (
    <div className="flex h-screen w-screen items-center justify-center overflow-hidden bg-[var(--background)] font-['Poppins',sans-serif] text-[var(--heading)] transition-colors duration-300">

      {/* Scaled card container */}
      <div
        style={{
          width: BASE_W * scale,
          height: BASE_H * scale,
        }}
      >
        <div
          className="flex overflow-hidden rounded-[64px] bg-[var(--surface)] shadow-[var(--shadow)] transition-colors duration-300"
          style={{
            width: BASE_W,
            height: BASE_H,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
        >

          {/* ---------- LEFT: Full background image ---------- */}
          <div
            className="shrink-0 bg-center bg-no-repeat"
            style={{
              width: 780,
              backgroundImage: `url(${bgImage})`,
              backgroundSize: "100% 100%",
            }}
          />

          {/* ---------- RIGHT: Reset Password form ---------- */}
          <div className="flex flex-1 flex-col justify-center gap-[26px] overflow-y-auto px-[88px] py-[40px]">

            {/* Heading */}
            <div className="flex items-center gap-[24px]">
              <span className="flex h-[80px] w-[80px] shrink-0 items-center justify-center rounded-full bg-[var(--light-beige)] text-[var(--primary)]">
                <Icon name="lock" size={40} />
              </span>

              <div>
                <h1 className="font-['Playfair_Display',serif] text-[54px] font-semibold leading-[60px] text-[var(--heading)]">
                  {success
                    ? "Password Changed"
                    : "Reset Password"}
                </h1>

                <p className="text-[24px] text-[var(--text-secondary)]">
                  {success
                    ? "You can now log in with your new password."
                    : "Create a new password for your SmartStock AI account."}
                </p>
              </div>
            </div>

            {/* ---------- Success message ---------- */}
            {success ? (
              <div className="flex flex-col gap-[26px]">
                <p
                  role="status"
                  className="flex items-center gap-[16px] rounded-[26px] border border-[var(--primary)]/30 bg-[var(--light-beige)] px-[28px] py-[22px] text-[26px] text-[var(--primary)]"
                >
                  <Icon name="checkCircle" size={36} />

                  Your password has been changed successfully!
                </p>

                <Link
                  to="/login"
                  className="primary-button flex h-[88px] w-full items-center justify-center rounded-full text-[32px] font-semibold"
                >
                  Go to Login
                </Link>
              </div>
            ) : (

              /* ---------- Reset password form ---------- */
              <form
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col gap-[26px]"
              >

                {/* New password */}
                <PasswordField
                  id="newPassword"
                  label="New Password"
                  placeholder="Enter your new password"
                  value={password}
                  onChange={handlePasswordChange}
                  invalid={passwordInvalid}
                >

                  {/* Password strength meter */}
                  {showMeter && (
                    <div
                      role="status"
                      aria-live="polite"
                      className="mt-[14px]"
                    >
                      <div className="h-[8px] overflow-hidden rounded-full bg-[var(--light-beige)]">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${barWidth}%`,
                            backgroundColor: barColor,
                          }}
                        />
                      </div>

                      <p
                        className="mt-[10px] flex items-center gap-[8px] text-[22px] font-medium"
                        style={{ color: barColor }}
                      >
                        <Icon
                          name={
                            strength.isStrong
                              ? "checkCircle"
                              : "xCircle"
                          }
                          size={24}
                        />

                        {strength.isStrong
                          ? "Strong password. You are good to go."
                          : `Weak password. Add ${joinList(
                              strength.missing
                            )}.`}
                      </p>
                    </div>
                  )}

                  {/* Password error */}
                  {errors.password && (
                    <p className="mt-[8px] text-[22px] text-[#b3261e]">
                      {errors.password}
                    </p>
                  )}
                </PasswordField>

                {/* Confirm password */}
                <PasswordField
                  id="confirmPassword"
                  label="Confirm Password"
                  placeholder="Confirm your new password"
                  value={confirm}
                  onChange={handleConfirmChange}
                  invalid={confirmInvalid}
                >

                  {/* Password mismatch */}
                  {confirmInvalid && (
                    <p className="mt-[8px] text-[22px] text-[#b3261e]">
                      {errors.confirm || "Passwords do not match!"}
                    </p>
                  )}

                  {/* Password match */}
                  {passwordsMatch && !confirmInvalid && (
                    <p className="mt-[8px] text-[22px] text-[var(--primary)]">
                      Passwords match.
                    </p>
                  )}
                </PasswordField>

                {/* Change password button */}
                <button
                  type="submit"
                  className="primary-button flex h-[88px] w-full cursor-pointer items-center justify-center rounded-full text-[32px] font-semibold"
                >
                  Change Password
                </button>
              </form>
            )}

            {/* ---------- Back to login ---------- */}
            <p className="border-t border-[var(--border)] pt-[22px] text-center text-[26px] text-[var(--heading)]">
              Remembered your password?{" "}

              <Link
                to="/login"
                className="inline-flex items-center gap-[2px] font-semibold text-[var(--primary)] hover:text-[var(--primary-hover)]"
              >
                <Icon name="chevronLeft" size={26} />

                Back to Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
