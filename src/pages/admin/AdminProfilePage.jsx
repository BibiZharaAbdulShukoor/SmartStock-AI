import { useEffect, useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  ShieldCheck,
  Save,
  Loader2,
  ArrowLeft,
  LockKeyhole,
  Eye,
  EyeOff,
  KeyRound,
  CheckCircle2,
} from "lucide-react";

import { Link } from "react-router-dom";

import {
  updateProfile,
  reauthenticateWithCredential,
  updatePassword,
  EmailAuthProvider,
} from "firebase/auth";

import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";

import { auth, db } from "../../firebase/firebase";

function AdminProfilePage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);

  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const [passwordSuccess, setPasswordSuccess] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    photoURL: "",
    role: "admin",
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // ================= LOAD PROFILE =================
  useEffect(() => {
    let mounted = true;

    const loadProfile = async () => {
      const user = auth.currentUser;

      if (!user) {
        if (mounted) {
          setErrorMessage("User is not authenticated.");
          setLoading(false);
        }
        return;
      }

      try {
        const snap = await getDoc(doc(db, "users", user.uid));

        const data = snap.exists() ? snap.data() : {};

        const profile = {
          fullName: data.fullName || data.name || user.displayName || "",
          email: user.email || data.email || "",
          phone: data.phone || data.phoneNumber || "",
          photoURL: data.photoURL || user.photoURL || "",
          role: data.role || "admin",
        };

        if (mounted) {
          setFormData(profile);
        }
      } catch (error) {
        console.error("Profile loading error:", error);

        if (mounted) {
          setErrorMessage("Failed to load profile. Please refresh the page.");
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    loadProfile();

    return () => {
      mounted = false;
    };
  }, []);

  // ================= FORM CHANGE =================
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSuccessMessage("");
    setErrorMessage("");
  };

  // ================= SAVE PROFILE =================
  const handleSave = async (e) => {
    e.preventDefault();

    const user = auth.currentUser;

    if (!user) {
      setErrorMessage("Please login again.");
      return;
    }

    if (!formData.fullName.trim()) {
      setErrorMessage("Full name is required.");
      return;
    }

    setSaving(true);
    setSuccessMessage("");
    setErrorMessage("");

    try {
      const updatedName = formData.fullName.trim();

      // Update Firebase Auth display name
      await updateProfile(user, {
        displayName: updatedName,
      });

      // Update Firestore profile
      await setDoc(
        doc(db, "users", user.uid),
        {
          fullName: updatedName,
          name: updatedName,
          phone: formData.phone.trim(),
          updatedAt: serverTimestamp(),
        },
        { merge: true },
      );

      const savedUser = {
        uid: user.uid,
        id: user.uid,
        fullName: updatedName,
        name: updatedName,
        email: user.email || formData.email,
        phone: formData.phone.trim(),
        photoURL: formData.photoURL || user.photoURL || "",
        role: formData.role,
        status: "active",
      };

      localStorage.setItem(
        "smartstock_current_user",
        JSON.stringify(savedUser),
      );

      sessionStorage.setItem(
        "smartstock_current_user",
        JSON.stringify(savedUser),
      );

      setFormData((prev) => ({
        ...prev,
        fullName: updatedName,
        phone: formData.phone.trim(),
      }));

      window.dispatchEvent(new Event("smartstock-user-updated"));

      setSuccessMessage("Profile updated successfully!");
    } catch (error) {
      console.error("Profile update error:", error);

      setErrorMessage(
        error.code === "permission-denied"
          ? "Permission denied. Check Firestore Rules and the admin role/status."
          : error.message || "Failed to update profile. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  // ================= PASSWORD FORM CHANGE =================
  const handlePasswordChange = (e) => {
    const { name, value } = e.target;

    setPasswordData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setPasswordError("");
    setPasswordSuccess("");
  };

  // ================= CHANGE PASSWORD =================
  const handleChangePassword = async (e) => {
    e.preventDefault();

    const user = auth.currentUser;

    setPasswordError("");
    setPasswordSuccess("");

    if (!user) {
      return setPasswordError("Please login again.");
    }

    if (!user.email) {
      return setPasswordError("Your account does not have an email address.");
    }

    const { currentPassword, newPassword, confirmPassword } = passwordData;

    if (!currentPassword || !newPassword || !confirmPassword) {
      return setPasswordError("Please fill in all password fields.");
    }

    if (newPassword.length < 6) {
      return setPasswordError(
        "New password must be at least 6 characters long.",
      );
    }

    if (newPassword !== confirmPassword) {
      return setPasswordError(
        "New password and confirm password do not match.",
      );
    }

    if (currentPassword === newPassword) {
      return setPasswordError(
        "New password must be different from the current password.",
      );
    }

    setChangingPassword(true);

    try {
      const credential = EmailAuthProvider.credential(
        user.email,
        currentPassword,
      );

      await reauthenticateWithCredential(user, credential);

      await updatePassword(user, newPassword);

      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      setPasswordSuccess("Password changed successfully!");
    } catch (error) {
      console.error("Password change error:", error);

      if (
        [
          "auth/wrong-password",
          "auth/invalid-credential",
          "auth/invalid-login-credentials",
        ].includes(error.code)
      ) {
        setPasswordError("Current password is incorrect.");
      } else if (error.code === "auth/weak-password") {
        setPasswordError("Your new password is too weak.");
      } else if (error.code === "auth/requires-recent-login") {
        setPasswordError(
          "Please logout and login again before changing your password.",
        );
      } else {
        setPasswordError(
          error.message || "Failed to change password. Please try again.",
        );
      }
    } finally {
      setChangingPassword(false);
    }
  };

  // ================= STYLES =================
  const fieldWrap = {
    backgroundColor: "var(--background)",
    borderColor: "var(--border)",
  };

  const muted = {
    color: "var(--text-secondary)",
  };

  const heading = {
    color: "var(--heading)",
  };

  const cardStyle = {
    backgroundColor: "var(--surface)",
    borderColor: "var(--border)",
    boxShadow: "var(--shadow)",
  };

  const inputClass = "w-full bg-transparent text-sm outline-none";

  // ================= LOADING =================
  if (loading) {
    return (
      <div
        className="flex min-h-[70vh] items-center justify-center"
        style={{ color: "var(--primary)" }}
      >
        <Loader2 size={30} className="animate-spin" />
      </div>
    );
  }

  // ================= PROFILE PAGE =================
  return (
    <div
      className="min-h-screen px-4 pb-8 pt-6 sm:px-6 lg:px-8"
      style={{
        color: "var(--heading)",
      }}
    >
      <div className="mx-auto max-w-5xl">
        {/* ================= HEADER ================= */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <UserRound size={24} style={{ color: "var(--primary)" }} />

              <h1 className="text-2xl font-bold">My Profile</h1>
            </div>

            <p className="text-sm" style={muted}>
              Manage your personal information and account details.
            </p>
          </div>

          <Link
            to="/admin/dashboard"
            className="flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition hover:opacity-80"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
              color: "var(--heading)",
            }}
          >
            <ArrowLeft size={17} />
            Back to Dashboard
          </Link>
        </div>

        {/* ================= MAIN GRID ================= */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[300px_1fr]">
          {/* ================= PROFILE CARD ================= */}
          <div className="h-fit rounded-2xl border p-6" style={cardStyle}>
            <div className="flex flex-col items-center text-center">
              {/* ADMIN INITIAL - NO PHOTO UPLOAD */}
              <div
                className="mb-4 flex h-28 w-28 items-center justify-center rounded-full border-4"
                style={{
                  backgroundColor: "var(--light-beige)",
                  borderColor: "var(--champagne)",
                }}
              >
                <span
                  className="text-5xl font-bold uppercase"
                  style={{ color: "var(--primary)" }}
                >
                  {formData.fullName.trim().charAt(0) || "A"}
                </span>
              </div>

              <h2 className="text-lg font-bold">
                {formData.fullName || "Admin User"}
              </h2>

              <p className="mt-1 text-sm" style={muted}>
                {formData.email}
              </p>

              <span
                className="mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold capitalize"
                style={{
                  backgroundColor: "var(--light-beige)",
                  color: "var(--primary)",
                }}
              >
                <ShieldCheck size={14} />
                {formData.role}
              </span>
            </div>

            <div
              className="mt-6 border-t pt-5"
              style={{ borderColor: "var(--border)" }}
            >
              <p className="text-xs leading-6" style={muted}>
                Your profile information is stored securely in your SmartStock
                AI account.
              </p>
            </div>
          </div>

          {/* ================= RIGHT CONTENT ================= */}
          <div className="space-y-6">
            {/* ================= PERSONAL INFORMATION ================= */}
            <div className="rounded-2xl border p-5 sm:p-7" style={cardStyle}>
              <div className="mb-6">
                <h2 className="text-lg font-bold">Personal Information</h2>

                <p className="mt-1 text-sm" style={muted}>
                  Update your personal details below.
                </p>
              </div>

              <form onSubmit={handleSave} className="space-y-5">
                {/* FULL NAME */}
                <div>
                  <label
                    className="mb-2 block text-sm font-semibold"
                    style={heading}
                  >
                    Full Name
                  </label>

                  <div
                    className="flex h-12 items-center gap-3 rounded-xl border px-3"
                    style={fieldWrap}
                  >
                    <UserRound size={18} style={muted} />

                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className={inputClass}
                      style={heading}
                      required
                    />
                  </div>
                </div>

                {/* EMAIL */}
                <div>
                  <label
                    className="mb-2 block text-sm font-semibold"
                    style={heading}
                  >
                    Email Address
                  </label>

                  <div
                    className="flex h-12 items-center gap-3 rounded-xl border px-3"
                    style={{
                      backgroundColor: "var(--light-beige)",
                      borderColor: "var(--border)",
                    }}
                  >
                    <Mail size={18} style={muted} />

                    <input
                      type="email"
                      value={formData.email}
                      readOnly
                      className={`${inputClass} cursor-not-allowed`}
                      style={muted}
                    />
                  </div>
                </div>

                {/* PHONE */}
                <div>
                  <label
                    className="mb-2 block text-sm font-semibold"
                    style={heading}
                  >
                    Phone Number
                  </label>

                  <div
                    className="flex h-12 items-center gap-3 rounded-xl border px-3"
                    style={fieldWrap}
                  >
                    <Phone size={18} style={muted} />

                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                      className={inputClass}
                      style={heading}
                    />
                  </div>
                </div>

                {/* ROLE */}
                <div>
                  <label
                    className="mb-2 block text-sm font-semibold"
                    style={heading}
                  >
                    Account Role
                  </label>

                  <div
                    className="flex h-12 items-center gap-3 rounded-xl border px-3"
                    style={{
                      backgroundColor: "var(--light-beige)",
                      borderColor: "var(--border)",
                    }}
                  >
                    <ShieldCheck
                      size={18}
                      style={{ color: "var(--primary)" }}
                    />

                    <input
                      type="text"
                      value={formData.role}
                      readOnly
                      className={`${inputClass} cursor-not-allowed capitalize`}
                      style={muted}
                    />
                  </div>
                </div>

                {/* SUCCESS MESSAGE */}
                {successMessage && (
                  <div
                    className="rounded-xl border px-4 py-3 text-sm font-medium"
                    style={{
                      backgroundColor: "rgba(95,111,92,0.10)",
                      borderColor: "var(--primary)",
                      color: "var(--primary)",
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={17} />
                      {successMessage}
                    </div>
                  </div>
                )}

                {/* ERROR MESSAGE */}
                {errorMessage && (
                  <div
                    className="rounded-xl border px-4 py-3 text-sm font-medium"
                    style={{
                      backgroundColor: "rgba(217,75,75,0.08)",
                      borderColor: "#D94B4B",
                      color: "#D94B4B",
                    }}
                  >
                    {errorMessage}
                  </div>
                )}

                {/* SAVE BUTTON */}
                <div
                  className="flex justify-end border-t pt-5"
                  style={{ borderColor: "var(--border)" }}
                >
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex min-w-[150px] items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                    style={{
                      background: "var(--gold-gradient)",
                      boxShadow: "var(--shadow)",
                    }}
                  >
                    {saving ? (
                      <>
                        <Loader2 size={17} className="animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save size={17} />
                        Save Changes
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>

            {/* ================= CHANGE PASSWORD ================= */}
            <div className="rounded-2xl border p-5 sm:p-7" style={cardStyle}>
              <div className="mb-6 flex items-center gap-3">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: "var(--light-beige)",
                    color: "var(--primary)",
                  }}
                >
                  <LockKeyhole size={21} />
                </div>

                <div>
                  <h2 className="text-lg font-bold">Change Password</h2>

                  <p className="mt-1 text-sm" style={muted}>
                    Update your account password securely.
                  </p>
                </div>
              </div>

              <form onSubmit={handleChangePassword} className="space-y-5">
                {[
                  {
                    label: "Current Password",
                    name: "currentPassword",
                    show: showCurrentPassword,
                    toggle: () => setShowCurrentPassword((v) => !v),
                    placeholder: "Enter current password",
                    auto: "current-password",
                    icon: KeyRound,
                  },
                  {
                    label: "New Password",
                    name: "newPassword",
                    show: showNewPassword,
                    toggle: () => setShowNewPassword((v) => !v),
                    placeholder: "Enter new password",
                    auto: "new-password",
                    icon: LockKeyhole,
                  },
                  {
                    label: "Confirm New Password",
                    name: "confirmPassword",
                    show: showConfirmPassword,
                    toggle: () => setShowConfirmPassword((v) => !v),
                    placeholder: "Confirm new password",
                    auto: "new-password",
                    icon: LockKeyhole,
                  },
                ].map((field) => {
                  const Icon = field.icon;

                  return (
                    <div key={field.name}>
                      <label
                        className="mb-2 block text-sm font-semibold"
                        style={heading}
                      >
                        {field.label}
                      </label>

                      <div
                        className="flex h-12 items-center gap-3 rounded-xl border px-3"
                        style={fieldWrap}
                      >
                        <Icon size={18} style={muted} />

                        <input
                          type={field.show ? "text" : "password"}
                          name={field.name}
                          value={passwordData[field.name]}
                          onChange={handlePasswordChange}
                          placeholder={field.placeholder}
                          className={inputClass}
                          style={heading}
                          autoComplete={field.auto}
                          minLength={
                            field.name !== "currentPassword" ? 6 : undefined
                          }
                          required
                        />

                        <button
                          type="button"
                          onClick={field.toggle}
                          aria-label={`Toggle ${field.label} visibility`}
                        >
                          {field.show ? (
                            <EyeOff size={18} style={muted} />
                          ) : (
                            <Eye size={18} style={muted} />
                          )}
                        </button>
                      </div>

                      {field.name === "newPassword" && (
                        <p className="mt-1 text-xs" style={muted}>
                          Minimum 6 characters.
                        </p>
                      )}
                    </div>
                  );
                })}

                {/* PASSWORD SUCCESS */}
                {passwordSuccess && (
                  <div
                    className="rounded-xl border px-4 py-3 text-sm font-medium"
                    style={{
                      backgroundColor: "rgba(95,111,92,0.10)",
                      borderColor: "var(--primary)",
                      color: "var(--primary)",
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={17} />
                      {passwordSuccess}
                    </div>
                  </div>
                )}

                {/* PASSWORD ERROR */}
                {passwordError && (
                  <div
                    className="rounded-xl border px-4 py-3 text-sm font-medium"
                    style={{
                      backgroundColor: "rgba(217,75,75,0.08)",
                      borderColor: "#D94B4B",
                      color: "#D94B4B",
                    }}
                  >
                    {passwordError}
                  </div>
                )}

                {/* CHANGE PASSWORD BUTTON */}
                <div
                  className="flex justify-end border-t pt-5"
                  style={{ borderColor: "var(--border)" }}
                >
                  <button
                    type="submit"
                    disabled={changingPassword}
                    className="flex min-w-[180px] items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                    style={{
                      backgroundColor: "var(--primary)",
                      boxShadow: "var(--shadow)",
                    }}
                  >
                    {changingPassword ? (
                      <>
                        <Loader2 size={17} className="animate-spin" />
                        Updating Password...
                      </>
                    ) : (
                      <>
                        <LockKeyhole size={17} />
                        Change Password
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminProfilePage;
