
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import bgImage from "../../assets/images/reset.png";

const BASE_W = 1930;
const BASE_H = 1200;

const paths = {
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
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
  crown: <path d="M3 7l4.5 4L12 4l4.5 7L21 7l-2 11H5L3 7z" />,
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
    </>
  ),
  pencil: (
    <>
      <path d="M4 20h4L19 9l-4-4L4 16v4z" />
      <path d="M13.5 6.5l4 4" />
    </>
  ),
  userPlus: (
    <>
      <circle cx="9" cy="8" r="4" />
      <path d="M2 21c0-4 3-7 7-7s7 3 7 7M19 8v6M16 11h6" />
    </>
  ),
  chevron: <path d="m9 6 6 6-6 6" />,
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

/* ---------- Reusable field ---------- */
function Field({
  label,
  icon,
  type = "text",
  placeholder,
  value,
  onChange,
  name,
  error,
}) {
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";

  return (
    <label className="block">
      <span className="mb-[8px] block text-[26px] font-semibold leading-[34px] text-[var(--heading)]">
        {label}
      </span>

      <span
        className={`flex h-[80px] items-center gap-[16px] rounded-full border-[1.5px] bg-[var(--surface)] px-[32px] focus-within:ring-4 ${
          error
            ? "border-[#b3261e] focus-within:ring-[#b3261e]/20"
            : "border-[var(--border)] focus-within:border-[var(--primary)] focus-within:ring-[var(--primary)]/20"
        }`}
      >
        <span className="flex text-[var(--text-secondary)]">
          <Icon name={icon} size={28} />
        </span>

        <input
          name={name}
          type={isPassword && visible ? "text" : type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required
          aria-invalid={Boolean(error)}
          className="min-w-0 flex-1 bg-transparent text-[28px] text-[var(--heading)] outline-none placeholder:text-[var(--text-secondary)]"
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? "Hide password" : "Show password"}
            className="flex cursor-pointer p-1 text-[var(--primary)]"
          >
            <Icon name={visible ? "eye" : "eyeOff"} size={30} />
          </button>
        )}
      </span>

      {error && (
        <p className="mt-[6px] text-[21px] leading-[28px] text-[#b3261e]">
          {error}
        </p>
      )}
    </label>
  );
}

/* ---------- Validation ---------- */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

function validateForm(values, isSignup) {
  const errors = {};

  if (isSignup && !values.fullName.trim()) {
    errors.fullName = "Full name is required.";
  }

  if (!values.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email =
      "Please enter a valid email address, for example name@example.com.";
  }

  if (!values.password) {
    errors.password = "Password is required.";
  } else if (isSignup) {
    const missing = [];

    if (values.password.length < MIN_PASSWORD_LENGTH) {
      missing.push(`at least ${MIN_PASSWORD_LENGTH} characters`);
    }
    if (!/[a-z]/.test(values.password)) missing.push("a lowercase letter");
    if (!/[A-Z]/.test(values.password)) missing.push("an uppercase letter");
    if (!/[0-9]/.test(values.password)) missing.push("a number");
    if (!/[^A-Za-z0-9]/.test(values.password)) {
      missing.push("a special character (for example ! @ # $ %)");
    }

    if (missing.length > 0) {
      errors.password = `Password must contain ${missing.join(", ")}.`;
    }
  }

  if (isSignup) {
    if (!values.confirm) {
      errors.confirm = "Please confirm your password.";
    } else if (values.password !== values.confirm) {
      errors.confirm = "Passwords do not match.";
    }
  }

  return errors;
}

/* ---------- Local storage ---------- */
const STORAGE_KEY = "smartstock_users";

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

async function hashPassword(password) {
  const data = new TextEncoder().encode(password);
  const buffer = await crypto.subtle.digest("SHA-256", data);

  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/* ---------- Main page ---------- */
export default function SignUpPage() {
  const [mode, setMode] = useState("signup");
  const [role, setRole] = useState("admin");
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirm: "",
  });

  /* ---------- Responsive scaling ---------- */
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const update = () =>
      setScale(
        Math.min(
          (window.innerWidth - 32) / BASE_W,
          (window.innerHeight - 32) / BASE_H,
          1.4
        )
      );

    update();

    window.addEventListener("resize", update);

    return () => window.removeEventListener("resize", update);
  }, []);

  const isSignup = mode === "signup";

  /* ---------- Switch mode ---------- */
  const switchMode = (newMode) => {
    setMode(newMode);
    setErrors({});
    setSuccess("");
  };

  /* ---------- Handle input ---------- */
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({ ...form, [name]: value });
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setSuccess("");
  };

  /* ---------- Submit form ---------- */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess("");

    const validationErrors = validateForm(form, isSignup);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    const users = getUsers();
    const email = form.email.trim().toLowerCase();
    const passwordHash = await hashPassword(form.password);

    if (isSignup) {
      if (users.some((user) => user.email === email)) {
        setErrors({
          email: "An account with this email already exists.",
        });
        return;
      }

      users.push({
        id: Date.now(),
        fullName: form.fullName.trim(),
        email,
        passwordHash,
        role,
        createdAt: new Date().toISOString(),
      });

      saveUsers(users);

      setSuccess("Account created successfully! You can now log in.");

      setForm({
        fullName: "",
        email: "",
        password: "",
        confirm: "",
      });
    } else {
      const user = users.find(
        (u) => u.email === email && u.passwordHash === passwordHash
      );

      if (!user) {
        setErrors({
          password: "Incorrect email or password.",
        });
        return;
      }

      setSuccess(`Welcome back, ${user.fullName}!`);
    }
  };

  /* ---------- Button styles ---------- */
  const tabBase =
    "flex cursor-pointer items-center justify-center gap-[12px] rounded-full py-[16px] text-[26px] font-semibold transition-colors duration-300";

  const roleBase =
    "flex h-[80px] cursor-pointer items-center justify-center gap-[18px] rounded-[26px] border-[1.5px] text-left transition-colors duration-300";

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
          className="theme-transition flex overflow-hidden rounded-[64px] bg-[var(--surface)] shadow-[var(--shadow)]"
          style={{
            width: BASE_W,
            height: BASE_H,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
        >

          {/* ---------- LEFT: Background image ---------- */}
          <div
            className="shrink-0 bg-center bg-no-repeat"
            style={{
              width: 780,
              backgroundImage: `url(${bgImage})`,
              backgroundSize: "100% 100%",
            }}
          />

          {/* ---------- RIGHT: Form ---------- */}
          <div className="flex flex-1 flex-col justify-center gap-[18px] overflow-y-auto px-[88px] py-[40px]">

            {/* Heading */}
            <div className="flex items-center gap-[24px]">
              <span className="flex h-[80px] w-[80px] shrink-0 items-center justify-center rounded-full bg-[var(--light-beige)] text-[var(--primary)]">
                <Icon name="userPlus" size={40} />
              </span>

              <div>
                <h2 className="font-['Playfair_Display',serif] text-[54px] font-semibold leading-[60px] text-[var(--heading)]">
                  {isSignup ? "Create Account" : "Welcome Back"}
                </h2>

                <p className="text-[24px] text-[var(--text-secondary)]">
                  {isSignup
                    ? "Join us and enjoy the best experience in bridal fashion"
                    : "Log in to manage your bridal stock"}
                </p>
              </div>
            </div>

            {/* ---------- Tabs ---------- */}
            <div
              className="grid grid-cols-2 gap-[8px] rounded-full border border-[var(--border)] bg-[var(--surface)] p-[6px]"
              role="tablist"
            >
              <button
                type="button"
                role="tab"
                aria-selected={!isSignup}
                onClick={() => switchMode("login")}
                className={`${tabBase} ${
                  !isSignup
                    ? "bg-[var(--primary)] text-white"
                    : "text-[var(--heading)] hover:bg-[var(--light-beige)]"
                }`}
              >
                <Icon name="user" size={26} />
                Login
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={isSignup}
                onClick={() => switchMode("signup")}
                className={`${tabBase} ${
                  isSignup
                    ? "bg-[var(--primary)] text-white"
                    : "text-[var(--heading)] hover:bg-[var(--light-beige)]"
                }`}
              >
                <Icon name="pencil" size={26} />
                Sign Up
              </button>
            </div>

            {/* ---------- Form ---------- */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col gap-[18px]"
            >
              {isSignup && (
                <Field
                  label="Full Name"
                  icon="user"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={form.fullName}
                  onChange={handleChange}
                  error={errors.fullName}
                />
              )}

              <Field
                label="Email Address"
                icon="mail"
                type="email"
                name="email"
                placeholder="Enter your email address"
                value={form.email}
                onChange={handleChange}
                error={errors.email}
              />

              {isSignup ? (
                <div className="grid grid-cols-2 items-start gap-[24px]">
                  <Field
                    label="Password"
                    icon="lock"
                    type="password"
                    name="password"
                    placeholder="Create a password"
                    value={form.password}
                    onChange={handleChange}
                    error={errors.password}
                  />

                  <Field
                    label="Confirm Password"
                    icon="lock"
                    type="password"
                    name="confirm"
                    placeholder="Confirm your password"
                    value={form.confirm}
                    onChange={handleChange}
                    error={errors.confirm}
                  />
                </div>
              ) : (
                <Field
                  label="Password"
                  icon="lock"
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={handleChange}
                  error={errors.password}
                />
              )}

              {/* ---------- Role selection ---------- */}
              {isSignup && (
                <div role="group" aria-label="Select your role">
                  <p className="mb-[8px] text-[26px] font-semibold leading-[34px] text-[var(--heading)]">
                    Select Your Role
                  </p>

                  <div className="grid grid-cols-2 gap-[24px]">

                    {/* Admin */}
                    <button
                      type="button"
                      onClick={() => setRole("admin")}
                      className={`${roleBase} ${
                        role === "admin"
                          ? "border-[var(--primary)] bg-[var(--light-beige)] text-[var(--primary)]"
                          : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[var(--primary)]"
                      }`}
                    >
                      <Icon name="crown" size={40} />

                      <span>
                        <strong className="block text-[26px] font-medium leading-[30px] text-[var(--heading)]">
                          Admin
                        </strong>

                        <small className="text-[20px] text-[var(--text-secondary)]">
                          (Full Access)
                        </small>
                      </span>
                    </button>

                    {/* Staff */}
                    <button
                      type="button"
                      onClick={() => setRole("staff")}
                      className={`${roleBase} ${
                        role === "staff"
                          ? "border-[var(--primary)] bg-[var(--light-beige)] text-[var(--primary)]"
                          : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[var(--primary)]"
                      }`}
                    >
                      <Icon name="briefcase" size={40} />

                      <span>
                        <strong className="block text-[26px] font-medium leading-[30px] text-[var(--heading)]">
                          Staff
                        </strong>

                        <small className="text-[20px] text-[var(--text-secondary)]">
                          (Limited Access)
                        </small>
                      </span>
                    </button>
                  </div>
                </div>
              )}

              {/* ---------- Success message ---------- */}
              {success && (
                <p
                  role="status"
                  className="rounded-[26px] border border-[var(--primary)]/30 bg-[var(--light-beige)] px-[28px] py-[18px] text-[24px] text-[var(--primary)]"
                >
                  {success}
                </p>
              )}

              {/* ---------- Submit button ---------- */}
              <button
                type="submit"
                className="primary-button flex h-[88px] w-full cursor-pointer items-center justify-center gap-[14px] rounded-full text-[32px] font-semibold"
              >
                <Icon name="userPlus" size={34} />

                {isSignup ? "Create Account" : "Login"}
              </button>
            </form>

            {/* ---------- Switch Login / Signup ---------- */}
            <p className="border-t border-[var(--border)] pt-[18px] text-center text-[26px] text-[var(--heading)]">
              {isSignup
                ? "Already have an account?"
                : "Don't have an account?"}{" "}

              <button
                type="button"
                onClick={() => switchMode(isSignup ? "login" : "signup")}
                className="inline-flex cursor-pointer items-center gap-[2px] font-semibold text-[var(--primary)] hover:text-[var(--primary-hover)]"
              >
                {isSignup ? "Login Now" : "Sign Up Now"}

                <Icon name="chevron" size={24} />
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
