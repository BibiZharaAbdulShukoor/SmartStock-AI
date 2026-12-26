import { useState } from "react";
import { Link } from "react-router-dom";
import {
  UserRound,
  Mail,
  Lock,
  Eye,
  EyeOff,
  UserPlus,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import logo from "../../assets/images/SmartStock-AI-Logo.png";
import bridalImage from "../../assets/images/bridal-login.png";

const STORAGE_KEY = "smartstock_users";

function getUsers() {
  try {
    const users = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(users) ? users : [];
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
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

function validateForm(form) {
  const errors = {};
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!form.fullName.trim()) {
    errors.fullName = "Full name is required.";
  }

  if (!form.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!emailRegex.test(form.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!form.password) {
    errors.password = "Password is required.";
  } else {
    const requirements = [];

    if (form.password.length < 8) requirements.push("at least 8 characters");
    if (!/[a-z]/.test(form.password)) requirements.push("a lowercase letter");
    if (!/[A-Z]/.test(form.password)) requirements.push("an uppercase letter");
    if (!/[0-9]/.test(form.password)) requirements.push("a number");
    if (!/[^A-Za-z0-9]/.test(form.password)) requirements.push("a special character");

    if (requirements.length) {
      errors.password = `Password must contain ${requirements.join(", ")}.`;
    }
  }

  if (!form.confirm) {
    errors.confirm = "Please confirm your password.";
  } else if (form.password !== form.confirm) {
    errors.confirm = "Passwords do not match.";
  }

  return errors;
}

function FormField({
  label,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
  icon: Icon,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";

  return (
    <div className="w-full min-w-0">
      <label
        htmlFor={name}
        className="mb-1 block text-[12px] font-semibold text-[var(--heading)]"
      >
        {label}
      </label>

      <div className="relative w-full">
        <Icon
          size={20}
          strokeWidth={1.7}
          className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
        />

        <input
          id={name}
          name={name}
          type={isPassword ? (showPassword ? "text" : "password") : type}
          autoComplete={
            name === "password"
              ? "new-password"
              : name === "confirm"
                ? "new-password"
                : name
          }
          dir="ltr"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required
          aria-invalid={Boolean(error)}
          className={`h-[46px] w-full rounded-[15px] border bg-transparent pl-[58px] pr-[42px] text-left text-[13px] text-[var(--heading)] outline-none transition-all duration-300 placeholder:text-[var(--text-secondary)] ${
            error
              ? "border-red-500"
              : "border-[var(--border)] focus:border-[var(--primary)] focus:shadow-[0_0_0_2px_rgba(95,111,92,0.10)]"
          }`}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((current) => !current)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] transition hover:text-[var(--primary-hover)]"
          >
            {showPassword ? (
              <EyeOff size={20} strokeWidth={1.7} />
            ) : (
              <Eye size={20} strokeWidth={1.7} />
            )}
          </button>
        )}
      </div>

      {error && (
        <p className="mt-1 text-[10px] leading-4 text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default function SignUpPage() {
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [generalError, setGeneralError] = useState("");
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirm: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
    setSuccess("");
    setGeneralError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setSuccess("");
    setGeneralError("");

    const validationErrors = validateForm(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    setLoading(true);

    try {
      const users = getUsers();

      if (users.length > 0) {
        setGeneralError(
          "Registration is closed. Please contact your administrator to create an account."
        );
        return;
      }

      const email = form.email.trim().toLowerCase();

      const emailExists = users.some(
        (user) => user.email?.trim().toLowerCase() === email
      );

      if (emailExists) {
        setErrors({
          email: "An account with this email already exists.",
        });
        return;
      }

      const passwordHash = await hashPassword(form.password);

      users.push({
        id: Date.now(),
        fullName: form.fullName.trim(),
        email,
        passwordHash,
        role: "admin",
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

      setErrors({});
    } catch (error) {
      console.error("Registration error:", error);
      setGeneralError(
        "Something went wrong while creating your account. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-dvh w-full items-center justify-center overflow-x-hidden bg-[var(--background)] px-3 py-4 sm:px-5 lg:h-dvh lg:min-h-0 lg:overflow-hidden lg:px-6 lg:py-3">
      <div className="mx-auto grid min-h-[620px] w-full max-w-[1050px] grid-cols-1 overflow-hidden rounded-[24px] bg-[var(--surface)] shadow-[0_8px_30px_rgba(75,45,25,0.14)] sm:rounded-[30px] lg:h-[min(700px,calc(100dvh-24px))] lg:min-h-0 lg:grid-cols-2 lg:rounded-[36px]">

        {/* LEFT PANEL - IMAGE */}
        <section className="relative order-1 min-h-[150px] overflow-hidden lg:order-1 lg:min-h-0">
          <img
            src={bridalImage}
            alt="Elegant bridal fashion"
            className="absolute inset-0 h-full w-full object-cover object-[center_15%]"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#292521]/65 via-transparent to-transparent" />

          <div className="absolute right-[5%] top-[4%] z-10">
            <img
              src={logo}
              alt="SmartStock AI Logo"
              className="h-auto max-h-[70px] w-[clamp(150px,15vw,220px)] object-contain"
            />
          </div>

          <div className="absolute bottom-[8%] left-[7%] right-[7%] z-10">
            <div className="mb-3 flex items-center gap-2 text-sm text-white/90">
              <Sparkles size={17} />
              <span>Luxury Bridal &amp; Evening Wear</span>
            </div>

            <h2 className="font-serif text-2xl italic tracking-wide text-[var(--champagne)] sm:text-3xl xl:text-4xl">
              Elegance Meets Intelligence
            </h2>

            <div className="my-4 flex items-center gap-3">
              <div className="h-px w-12 bg-[var(--champagne)]" />
              <div className="h-1.5 w-1.5 rounded-full bg-[var(--champagne)]" />
              <div className="h-px w-12 bg-[var(--champagne)]" />
            </div>

            <p className="max-w-md text-xs leading-6 tracking-wide text-white/90 sm:text-sm">
              A smarter way to manage your
              <br />
              bridal and evening wear collection.
            </p>
          </div>
        </section>

        {/* RIGHT PANEL - SIGN UP FORM */}
        <section className="order-2 flex min-h-full flex-col bg-[var(--surface)] px-5 py-6 sm:px-8 lg:order-2 lg:min-h-0 lg:overflow-hidden lg:px-9 lg:pt-5 lg:pb-2 xl:px-11">
          <div className="mx-auto flex w-full max-w-[400px] flex-1 flex-col items-center justify-center gap-2 pt-1 lg:min-h-0">

            {/* Logo and Heading */}
            <div className="flex w-full flex-col items-center text-center">
              <img
                src={logo}
                alt="SmartStock AI Logo"
                className="mb-1 h-[58px] w-[155px] shrink-0 object-contain"
              />

              <h1 className="font-serif text-[27px] font-medium leading-tight tracking-wide text-[var(--heading)] sm:text-[30px]">
                Create Account
              </h1>

              <p className="mt-1 text-xs tracking-wide text-[var(--text-secondary)]">
                Join SmartStock AI and manage your boutique
              </p>
            </div>

            {/* Login and Sign Up Tabs */}
            <div className="grid w-full grid-cols-2 gap-3">
              <Link
                to="/login"
                className="flex h-[42px] items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] text-sm font-semibold text-[var(--text-secondary)] transition-all duration-300 hover:border-[var(--primary)] hover:bg-[var(--light-beige)]"
              >
                <UserRound size={18} strokeWidth={1.8} />
                Login
              </Link>

              <div
                aria-current="page"
                className="flex h-[42px] items-center justify-center gap-2 rounded-full border border-[var(--primary)] bg-[var(--primary)] text-sm font-semibold text-white shadow-[0_4px_12px_rgba(95,111,92,0.22)]"
              >
                <UserPlus size={18} strokeWidth={1.8} />
                Sign Up
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex w-full flex-col gap-2.5"
            >
              <FormField
                label="Full Name"
                name="fullName"
                placeholder="Full Name"
                value={form.fullName}
                onChange={handleChange}
                error={errors.fullName}
                icon={UserRound}
              />

              <FormField
                label="Email Address"
                name="email"
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                error={errors.email}
                icon={Mail}
              />

              <div className="grid grid-cols-2 gap-3">
                <FormField
                  label="Password"
                  name="password"
                  type="password"
                  placeholder="Password"
                  value={form.password}
                  onChange={handleChange}
                  error={errors.password}
                  icon={Lock}
                />

                <FormField
                  label="Confirm Password"
                  name="confirm"
                  type="password"
                  placeholder="Confirm"
                  value={form.confirm}
                  onChange={handleChange}
                  error={errors.confirm}
                  icon={Lock}
                />
              </div>


              {success && (
                <div
                  role="status"
                  className="rounded-xl border border-[var(--primary)]/30 bg-[var(--light-beige)] p-2 text-xs text-[var(--primary)]"
                >
                  <p className="font-medium">{success}</p>
                  <Link
                    to="/login"
                    className="mt-1 inline-flex items-center gap-1 font-semibold underline"
                  >
                    Go to Login <ArrowRight size={14} />
                  </Link>
                </div>
              )}

              {generalError && (
                <p role="alert" className="text-xs text-red-600">
                  {generalError}
                </p>
              )}

              <button
                type="submit"
                disabled={loading || getUsers().length > 0}
                className="group flex h-[48px] w-full items-center justify-center gap-3 rounded-full bg-[var(--primary)] text-[13px] font-semibold tracking-wide text-white shadow-[0_5px_15px_rgba(95,111,92,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--primary-hover)] hover:shadow-[0_8px_20px_rgba(95,111,92,0.3)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span>{loading ? "Creating Account..." : "Create Account"}</span>

                {!loading && (
                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                )}
              </button>
            </form>


          </div>

          <div className="mt-auto shrink-0 pb-1 pt-6 text-center">
            <p className="text-[10px] tracking-wide text-[var(--text-secondary)]">
              Â© 2026 SmartStock AI. All rights reserved.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

