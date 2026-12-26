import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import {
  doc,
  getDoc,
  serverTimestamp,
  updateDoc,
  setDoc,
} from "firebase/firestore";

import bgImage from "../../assets/images/reset.png";
import { auth, db } from "../../firebase/firebase";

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
  invite: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M19 8v6M16 11h6" />
    </>
  ),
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

function Field({
  label,
  icon,
  type = "text",
  placeholder,
  value,
  onChange,
  name,
  error,
  readOnly = false,
}) {
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";
  return (
    <label className="block">
      <span className="mb-[8px] block text-[26px] font-semibold leading-[34px] text-[var(--heading)]">
        {label}
      </span>
      <span
        className={`flex h-[80px] items-center gap-[16px] rounded-full border-[1.5px] bg-[var(--surface)] px-[32px] focus-within:ring-4 ${error ? "border-[#b3261e] focus-within:ring-[#b3261e]/20" : "border-[var(--border)] focus-within:border-[var(--primary)] focus-within:ring-[var(--primary)]/20"}`}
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
          readOnly={readOnly}
          autoComplete={isPassword ? "new-password" : "email"}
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

export default function SignUpPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const inviteToken = searchParams.get("invite");
  const [scale, setScale] = useState(1);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [invite, setInvite] = useState(null);
  const [checkingInvite, setCheckingInvite] = useState(true);

  useEffect(() => {
    const update = () =>
      setScale(
        Math.min(
          (window.innerWidth - 32) / BASE_W,
          (window.innerHeight - 32) / BASE_H,
          1.4,
        ),
      );
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    let active = true;
    async function checkInvitation() {
      if (!inviteToken) {
        setErrors({
          page: "This page is only available through an invitation link from your SmartStock administrator.",
        });
        setCheckingInvite(false);
        return;
      }
      try {
        const inviteRef = doc(db, "staffInvitations", inviteToken);
        const inviteSnap = await getDoc(inviteRef);
        if (!inviteSnap.exists())
          throw new Error("This invitation is invalid or has expired.");
        const data = inviteSnap.data();
        const expired = data.expiresAt?.toDate
          ? data.expiresAt.toDate().getTime() < Date.now()
          : false;
        if (data.status !== "pending" || expired || data.role !== "staff")
          throw new Error(
            "This invitation is no longer valid. Please contact your administrator.",
          );
        if (active) {
          setInvite({ ...data, ref: inviteRef });
          setForm((current) => ({
            ...current,
            fullName: data.fullName || "",
            email: data.email || "",
          }));
        }
      } catch (error) {
        if (active)
          setErrors({
            page: error.message || "Could not verify this invitation.",
          });
      } finally {
        if (active) setCheckingInvite(false);
      }
    }
    checkInvitation();
    return () => {
      active = false;
    };
  }, [inviteToken]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "", page: "" }));
    setMessage("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    const nextErrors = {};
    if (!invite) nextErrors.page = "A valid staff invitation is required.";
    if (form.fullName.trim().length < 2)
      nextErrors.fullName = "Please enter your full name.";
    if (form.password.length < 8)
      nextErrors.password = "Password must contain at least 8 characters.";
    else if (
      !/[a-z]/.test(form.password) ||
      !/[A-Z]/.test(form.password) ||
      !/[0-9]/.test(form.password) ||
      !/[^A-Za-z0-9]/.test(form.password)
    )
      nextErrors.password =
        "Use uppercase, lowercase, number, and special character.";
    if (form.password !== form.confirm)
      nextErrors.confirm = "Passwords do not match.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setLoading(true);
    try {
      const normalizedEmail = form.email.trim().toLowerCase();
      if (
        normalizedEmail !==
        String(invite.email || "")
          .trim()
          .toLowerCase()
      ) {
        throw new Error("The email address does not match this invitation.");
      }

      const credential = await createUserWithEmailAndPassword(
        auth,
        normalizedEmail,
        form.password,
      );
      await setDoc(doc(db, "users", credential.user.uid), {
        uid: credential.user.uid,
        fullName: form.fullName.trim(),
        email: normalizedEmail,
        role: "staff",
        status: "active",
        createdAt: serverTimestamp(),
        invitedAt: invite.createdAt || null,
      });
      await updateDoc(invite.ref, {
        status: "accepted",
        acceptedAt: serverTimestamp(),
        acceptedBy: credential.user.uid,
      });
      setMessage(
        "Your staff account is active. Redirecting to your dashboard...",
      );
      window.setTimeout(
        () => navigate("/staff/dashboard", { replace: true }),
        900,
      );
    } catch (error) {
      let friendly =
        error.message || "Could not activate your account. Please try again.";
      if (error.code === "auth/email-already-in-use")
        friendly =
          "An account already exists for this email. Please sign in or contact your administrator.";
      if (error.code === "auth/weak-password")
        friendly = "Please choose a stronger password.";
      if (
        error.code === "permission-denied" ||
        error.code === "firestore/permission-denied"
      )
        friendly =
          "Firebase permissions are not configured for invitation activation yet. Contact your administrator.";
      setErrors({ page: friendly });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen w-screen items-center justify-center overflow-hidden bg-[var(--background)] font-['Poppins',sans-serif] text-[var(--heading)] transition-colors duration-300">
      <div style={{ width: BASE_W * scale, height: BASE_H * scale }}>
        <div
          className="theme-transition flex overflow-hidden rounded-[64px] bg-[var(--surface)] shadow-[var(--shadow)]"
          style={{
            width: BASE_W,
            height: BASE_H,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
        >
          <div
            className="shrink-0 bg-center bg-no-repeat"
            style={{
              width: 780,
              backgroundImage: `url(${bgImage})`,
              backgroundSize: "100% 100%",
            }}
          />
          <div className="flex flex-1 flex-col justify-center gap-[24px] overflow-y-auto px-[88px] py-[50px]">
            <div className="flex items-center gap-[24px]">
              <span className="flex h-[80px] w-[80px] shrink-0 items-center justify-center rounded-full bg-[var(--light-beige)] text-[var(--primary)]">
                <Icon name="invite" size={40} />
              </span>
              <div>
                <h2 className="font-['Playfair_Display',serif] text-[54px] font-semibold leading-[60px] text-[var(--heading)]">
                  Activate Staff Account
                </h2>
                <p className="text-[24px] text-[var(--text-secondary)]">
                  Accept your invitation and create a password
                </p>
              </div>
            </div>

            {checkingInvite ? (
              <p className="text-[25px] text-[var(--text-secondary)]">
                Verifying your invitation...
              </p>
            ) : errors.page && !invite ? (
              <div className="rounded-[24px] border border-[#b3261e]/30 bg-[#b3261e]/5 p-[28px] text-[23px] text-[#b3261e]">
                {errors.page}
                <p className="mt-4 text-[20px] text-[var(--text-secondary)]">
                  If you are a staff member, ask your administrator to send you
                  a new invitation link.
                </p>
              </div>
            ) : (
              <>
                <div className="rounded-[24px] border border-[var(--border)] bg-[var(--light-beige)]/40 p-[24px] text-[22px] text-[var(--text-secondary)]">
                  You have been invited to join SmartStock AI as a{" "}
                  <strong className="text-[var(--primary)]">Staff</strong>{" "}
                  member. Your role is assigned by the administrator.
                </div>
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="flex flex-col gap-[18px]"
                >
                  <Field
                    label="Full Name"
                    icon="user"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={form.fullName}
                    onChange={handleChange}
                    error={errors.fullName}
                  />
                  <Field
                    label="Invited Email Address"
                    icon="mail"
                    type="email"
                    name="email"
                    placeholder="Your invited email"
                    value={form.email}
                    onChange={handleChange}
                    error={errors.email}
                    readOnly
                  />
                  <div className="grid grid-cols-2 items-start gap-[24px]">
                    <Field
                      label="Create Password"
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
                      placeholder="Confirm password"
                      value={form.confirm}
                      onChange={handleChange}
                      error={errors.confirm}
                    />
                  </div>
                  {errors.page && (
                    <p className="rounded-xl bg-[#b3261e]/5 p-3 text-[20px] text-[#b3261e]">
                      {errors.page}
                    </p>
                  )}
                  {message && (
                    <p className="rounded-xl bg-[var(--light-beige)] p-3 text-[20px] text-[var(--primary)]">
                      {message}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={loading || !invite}
                    className="mt-[8px] flex h-[82px] items-center justify-center rounded-full bg-[var(--primary)] text-[27px] font-semibold text-white transition hover:bg-[var(--primary-hover)] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading
                      ? "Activating Account..."
                      : "Activate Staff Account"}
                  </button>
                </form>
              </>
            )}
            <p className="text-center text-[21px] text-[var(--text-secondary)]">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-[var(--primary)] hover:underline"
              >
                Log in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
