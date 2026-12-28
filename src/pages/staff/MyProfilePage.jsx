import { useEffect, useState } from "react";

import {
  updateProfile,
  EmailAuthProvider,
  reauthenticateWithCredential,
  updatePassword,
} from "firebase/auth";

import { doc, getDoc, updateDoc } from "firebase/firestore";

import {
  User,
  Lock,
  Eye,
  EyeOff,
  Save,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import StaffPageHeader from "../../components/staff-panel/common/StaffPageHeader";
import { auth, db } from "../../firebase/firebase";

// =====================================
// PASSWORD INPUT
// =====================================
function PasswordInput({
  label,
  value,
  onChange,
  show,
  setShow,
  placeholder,
  autoComplete,
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-[var(--heading)]">
        {label}
      </span>

      <div className="relative">
        <input
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 pr-12 text-sm text-[var(--heading)] outline-none transition focus:border-[var(--primary)]"
          required
        />

        <button
          type="button"
          onClick={() => setShow((prev) => !prev)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
          aria-label={show ? "Hide password" : "Show password"}
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </label>
  );
}

// =====================================
// MY PROFILE PAGE
// =====================================
export default function MyProfilePage() {
  const [profile, setProfile] = useState({
    fullName: "",
    email: "",
    role: "",
    department: "",
  });

  const [loading, setLoading] = useState(true);
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileSuccess, setProfileSuccess] = useState("");
  const [profileError, setProfileError] = useState("");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [passwordSaving, setPasswordSaving] = useState(false);
  const [passwordSuccess, setPasswordSuccess] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // =====================================
  // SYNC USER DATA WITH NAVBAR
  // =====================================
  const syncUserData = (updatedUser) => {
    localStorage.setItem(
      "smartstock_current_user",
      JSON.stringify(updatedUser),
    );

    sessionStorage.setItem(
      "smartstock_current_user",
      JSON.stringify(updatedUser),
    );

    // Notify Navbar immediately
    window.dispatchEvent(
      new CustomEvent("smartstock-user-updated", {
        detail: updatedUser,
      }),
    );

    // Also notify other components
    window.dispatchEvent(new Event("storage"));
  };

  // =====================================
  // LOAD PROFILE
  // =====================================
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const user = auth.currentUser;

        if (!user) {
          setProfileError("You are not logged in.");
          return;
        }

        const userRef = doc(db, "users", user.uid);
        const userSnap = await getDoc(userRef);

        if (userSnap.exists()) {
          const data = userSnap.data();

          setProfile({
            fullName: data.fullName || data.name || user.displayName || "",
            email: data.email || user.email || "",
            role: data.role || "Staff",
            department: data.department || "",
          });
        } else {
          setProfile({
            fullName: user.displayName || "",
            email: user.email || "",
            role: "Staff",
            department: "",
          });
        }
      } catch (error) {
        console.error("Profile loading error:", error);
        setProfileError("Failed to load profile.");
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  // =====================================
  // SAVE PROFILE
  // =====================================
  const handleProfileSave = async (e) => {
    e.preventDefault();

    setProfileSaving(true);
    setProfileSuccess("");
    setProfileError("");

    try {
      const user = auth.currentUser;

      if (!user) {
        throw new Error("You are not logged in.");
      }

      const fullName = profile.fullName.trim();

      if (!fullName) {
        throw new Error("Full name is required.");
      }

      const userRef = doc(db, "users", user.uid);

      // Update Firestore
      await updateDoc(userRef, {
        fullName,
      });

      // Update Firebase Auth display name
      await updateProfile(user, {
        displayName: fullName,
      });

      // Get existing user data
      const oldUser = JSON.parse(
        sessionStorage.getItem("smartstock_current_user") ||
          localStorage.getItem("smartstock_current_user") ||
          "{}",
      );

      // Prepare updated user
      const updatedUser = {
        ...oldUser,
        uid: user.uid,
        id: user.uid,
        fullName,
        name: fullName,
        email: user.email,
        role: profile.role,
        department: profile.department,
      };

      // Save and notify Navbar
      syncUserData(updatedUser);

      setProfileSuccess("Profile updated successfully.");
    } catch (error) {
      console.error("Profile update error:", error);

      if (error.code === "permission-denied") {
        setProfileError(
          "Permission denied. Please check your Firestore Rules.",
        );
      } else {
        setProfileError(error.message || "Failed to update profile.");
      }
    } finally {
      setProfileSaving(false);
    }
  };

  // =====================================
  // CHANGE PASSWORD
  // =====================================
  const handlePasswordChange = async (e) => {
    e.preventDefault();

    setPasswordSuccess("");
    setPasswordError("");

    const user = auth.currentUser;

    if (!user || !user.email) {
      setPasswordError("You are not logged in.");
      return;
    }

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError("Please fill in all password fields.");
      return;
    }

    if (newPassword.length < 6) {
      setPasswordError("New password must contain at least 6 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError("New password and confirmation do not match.");
      return;
    }

    if (currentPassword === newPassword) {
      setPasswordError(
        "Your new password must be different from your current password.",
      );
      return;
    }

    setPasswordSaving(true);

    try {
      const credential = EmailAuthProvider.credential(
        user.email,
        currentPassword,
      );

      await reauthenticateWithCredential(user, credential);

      await updatePassword(user, newPassword);

      setPasswordSuccess("Password changed successfully.");

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      console.error("Password change error:", error);

      switch (error.code) {
        case "auth/invalid-credential":
        case "auth/wrong-password":
          setPasswordError("Your current password is incorrect.");
          break;

        case "auth/weak-password":
          setPasswordError(
            "Your new password is too weak. Use at least 6 characters.",
          );
          break;

        case "auth/requires-recent-login":
          setPasswordError(
            "Please log in again before changing your password.",
          );
          break;

        case "auth/too-many-requests":
          setPasswordError("Too many attempts. Please try again later.");
          break;

        default:
          setPasswordError(error.message || "Failed to change password.");
      }
    } finally {
      setPasswordSaving(false);
    }
  };

  // =====================================
  // LOADING
  // =====================================
  if (loading) {
    return (
      <>
        <StaffPageHeader
          title={
            <span className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e9ede5] text-[#5f6f5c]">
                <User size={22} />
              </span>
              <span>My Profile</span>
            </span>
          }
          subtitle="Manage your personal staff information."
        />

        <div className="card p-6 text-sm text-[var(--text-secondary)]">
          Loading profile...
        </div>
      </>
    );
  }

  // =====================================
  // UI
  // =====================================
  return (
    <>
      <StaffPageHeader
        title={
          <span className="inline-flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e9ede5] text-[#5f6f5c]">
              <User size={22} />
            </span>
            <span>My Profile</span>
          </span>
        }
        subtitle="Manage your personal staff information."
      />

      <div className="max-w-2xl space-y-6">
        {/* PERSONAL INFORMATION */}
        <form
          onSubmit={handleProfileSave}
          className="card space-y-5 rounded-2xl p-6"
        >
          <div className="flex items-center gap-3">
            <div className="grid size-12 place-items-center rounded-xl bg-[var(--light-beige)] text-[var(--primary)]">
              <User size={22} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-[var(--heading)]">
                Personal Information
              </h2>

              <p className="text-sm text-[var(--text-secondary)]">
                Update your staff profile details.
              </p>
            </div>
          </div>

          {profileError && (
            <div className="flex items-start gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-600">
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
              {profileError}
            </div>
          )}

          {profileSuccess && (
            <div className="flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-600">
              <CheckCircle size={18} />
              {profileSuccess}
            </div>
          )}

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-[var(--heading)]">
              Full Name
            </span>

            <input
              type="text"
              value={profile.fullName}
              onChange={(e) =>
                setProfile((prev) => ({
                  ...prev,
                  fullName: e.target.value,
                }))
              }
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--heading)] outline-none focus:border-[var(--primary)]"
              required
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-[var(--heading)]">
              Email Address
            </span>

            <input
              type="email"
              value={profile.email}
              readOnly
              className="w-full cursor-not-allowed rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--text-secondary)]"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-[var(--heading)]">
              Job Title
            </span>

            <input
              type="text"
              value={profile.role}
              readOnly
              className="w-full cursor-not-allowed rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--text-secondary)]"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-[var(--heading)]">
              Department
            </span>

            <input
              type="text"
              value={profile.department}
              readOnly
              className="w-full cursor-not-allowed rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--text-secondary)]"
            />
          </label>

          <button
            type="submit"
            disabled={profileSaving}
            className="primary-button flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold disabled:opacity-50"
          >
            <Save size={17} />
            {profileSaving ? "Saving..." : "Save Changes"}
          </button>
        </form>

        {/* CHANGE PASSWORD */}
        <form
          onSubmit={handlePasswordChange}
          className="card space-y-5 rounded-2xl p-6"
        >
          <div className="flex items-center gap-3">
            <div className="grid size-12 place-items-center rounded-xl bg-[var(--light-beige)] text-[var(--primary)]">
              <Lock size={22} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-[var(--heading)]">
                Change Password
              </h2>

              <p className="text-sm text-[var(--text-secondary)]">
                Update your account password securely.
              </p>
            </div>
          </div>

          {passwordError && (
            <div className="flex items-start gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-600">
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
              {passwordError}
            </div>
          )}

          {passwordSuccess && (
            <div className="flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-600">
              <CheckCircle size={18} />
              {passwordSuccess}
            </div>
          )}

          <PasswordInput
            label="Current Password"
            value={currentPassword}
            onChange={setCurrentPassword}
            show={showCurrentPassword}
            setShow={setShowCurrentPassword}
            placeholder="Enter your current password"
            autoComplete="current-password"
          />

          <PasswordInput
            label="New Password"
            value={newPassword}
            onChange={setNewPassword}
            show={showNewPassword}
            setShow={setShowNewPassword}
            placeholder="Enter your new password"
            autoComplete="new-password"
          />

          <PasswordInput
            label="Confirm New Password"
            value={confirmPassword}
            onChange={setConfirmPassword}
            show={showConfirmPassword}
            setShow={setShowConfirmPassword}
            placeholder="Confirm your new password"
            autoComplete="new-password"
          />

          <p className="text-xs text-[var(--text-secondary)]">
            Your password must contain at least 6 characters.
          </p>

          <button
            type="submit"
            disabled={passwordSaving}
            className="primary-button flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold disabled:opacity-50"
          >
            <Lock size={17} />
            {passwordSaving ? "Changing Password..." : "Change Password"}
          </button>
        </form>
      </div>
    </>
  );
}
