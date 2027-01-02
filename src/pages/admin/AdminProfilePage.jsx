import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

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
  Building2,
  ImagePlus,
  Trash2,
  Palette,
  AlertCircle,
} from "lucide-react";

import {
  updateProfile,
  reauthenticateWithCredential,
  updatePassword,
  EmailAuthProvider,
} from "firebase/auth";

import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";

import { auth, db } from "../../firebase/firebase";

// ================= STORAGE KEYS =================

const BRANDING_STORAGE_KEY = "smartstock_dashboard_branding";

// ================= DEFAULT BRANDING =================

const defaultBranding = {
  dashboardName: "SmartStock AI",
  dashboardLogo: "",
};

// ================= MAIN COMPONENT =================

function AdminProfilePage() {
  // ================= PROFILE STATES =================

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    photoURL: "",
    role: "",
  });

  // ================= PASSWORD STATES =================

  const [changingPassword, setChangingPassword] = useState(false);

  const [passwordSuccess, setPasswordSuccess] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // ================= BRANDING STATES =================

  const [branding, setBranding] = useState(defaultBranding);

  const [savingBranding, setSavingBranding] = useState(false);
  const [brandingSuccess, setBrandingSuccess] = useState("");
  const [brandingError, setBrandingError] = useState("");

  // ================= LOAD DATA =================

  useEffect(() => {
    const loadData = async () => {
      try {
        const user = auth.currentUser;

        if (!user) {
          setError("User is not signed in.");
          return;
        }

        // Load Firebase profile
        const userRef = doc(db, "users", user.uid);
        const userSnap = await getDoc(userRef);

        let profileData = {};

        if (userSnap.exists()) {
          profileData = userSnap.data();
        }

        setFormData({
          fullName:
            profileData.fullName || profileData.name || user.displayName || "",

          email: user.email || profileData.email || "",

          phone: profileData.phone || "",

          photoURL: user.photoURL || profileData.photoURL || "",

          role: profileData.role || "admin",
        });

        // Load dashboard branding from LocalStorage
        try {
          const savedBranding = localStorage.getItem(BRANDING_STORAGE_KEY);

          if (savedBranding) {
            const parsedBranding = JSON.parse(savedBranding);

            setBranding({
              dashboardName:
                parsedBranding.dashboardName || defaultBranding.dashboardName,

              dashboardLogo: parsedBranding.dashboardLogo || "",
            });
          }
        } catch (brandingLoadError) {
          console.error("Error loading dashboard branding:", brandingLoadError);

          setBranding(defaultBranding);
        }
      } catch (err) {
        console.error("Profile loading error:", err);
        setError("Failed to load profile information.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // ================= PROFILE INPUT CHANGE =================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ================= SAVE PROFILE =================

  const handleSave = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const user = auth.currentUser;

    if (!user) {
      setError("Please sign in to your account first.");
      return;
    }

    if (!formData.fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }

    try {
      setSaving(true);

      // Update Firebase Auth
      await updateProfile(user, {
        displayName: formData.fullName.trim(),
      });

      // Update Firestore
      const userRef = doc(db, "users", user.uid);

      await setDoc(
        userRef,
        {
          fullName: formData.fullName.trim(),
          name: formData.fullName.trim(),
          phone: formData.phone.trim(),
          updatedAt: serverTimestamp(),
        },
        { merge: true },
      );

      // Update local user data
      const updatedUser = {
        uid: user.uid,
        fullName: formData.fullName.trim(),
        name: formData.fullName.trim(),
        email: formData.email,
        phone: formData.phone.trim(),
        role: formData.role,
      };

      localStorage.setItem(
        "smartstock_current_user",
        JSON.stringify(updatedUser),
      );

      sessionStorage.setItem(
        "smartstock_current_user",
        JSON.stringify(updatedUser),
      );

      // Notify other components
      window.dispatchEvent(new Event("smartstock-user-updated"));

      setSuccess("Profile information updated successfully.");
    } catch (err) {
      console.error("Profile save error:", err);

      setError("Failed to save profile information. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  // ================= PASSWORD INPUT CHANGE =================

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;

    setPasswordData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ================= CHANGE PASSWORD =================

  const handleChangePassword = async (e) => {
    e.preventDefault();

    setPasswordError("");
    setPasswordSuccess("");

    const user = auth.currentUser;

    if (!user || !user.email) {
      setPasswordError("Valid user account not found.");
      return;
    }

    const { currentPassword, newPassword, confirmPassword } = passwordData;

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError("Please fill in all password fields.");
      return;
    }

    if (newPassword.length < 6) {
      setPasswordError("New password must be at least 6 characters long.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError("New password and confirmation password do not match.");
      return;
    }

    if (currentPassword === newPassword) {
      setPasswordError(
        "New password must be different from your current password.",
      );
      return;
    }

    try {
      setChangingPassword(true);

      const credential = EmailAuthProvider.credential(
        user.email,
        currentPassword,
      );

      // Reauthenticate user
      await reauthenticateWithCredential(user, credential);

      // Update password
      await updatePassword(user, newPassword);

      setPasswordSuccess("Password changed successfully.");

      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (err) {
      console.error("Password change error:", err);

      if (
        err.code === "auth/wrong-password" ||
        err.code === "auth/invalid-credential"
      ) {
        setPasswordError("Incorrect current password.");
      } else if (err.code === "auth/weak-password") {
        setPasswordError(
          "New password is too weak. Please choose a stronger password.",
        );
      } else if (err.code === "auth/requires-recent-login") {
        setPasswordError("Please sign in again before changing your password.");
      } else {
        setPasswordError("Failed to change password. Please try again.");
      }
    } finally {
      setChangingPassword(false);
    }
  };

  // ================= BRANDING INPUT CHANGE =================

  const handleBrandingChange = (e) => {
    const { name, value } = e.target;

    setBranding((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ================= LOGO UPLOAD =================

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setBrandingError("");
    setBrandingSuccess("");

    // Only allow image files
    if (!file.type.startsWith("image/")) {
      setBrandingError("Please select a valid image file.");
      e.target.value = "";
      return;
    }

    // Maximum size: 1 MB
    if (file.size > 1024 * 1024) {
      setBrandingError("Logo file size must not exceed 1 MB.");

      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setBranding((prev) => ({
        ...prev,
        dashboardLogo: reader.result,
      }));
    };

    reader.onerror = () => {
      setBrandingError("Failed to read the logo file. Please try again.");
    };

    reader.readAsDataURL(file);

    // Allow selecting the same file again
    e.target.value = "";
  };

  // ================= REMOVE LOGO =================

  const handleRemoveLogo = () => {
    setBranding((prev) => ({
      ...prev,
      dashboardLogo: "",
    }));

    setBrandingSuccess("");
    setBrandingError("");
  };

  // ================= SAVE BRANDING =================

  const handleSaveBranding = (e) => {
    e.preventDefault();

    setBrandingError("");
    setBrandingSuccess("");

    if (!branding.dashboardName.trim()) {
      setBrandingError("Please enter a dashboard name.");
      return;
    }

    try {
      setSavingBranding(true);

      const updatedBranding = {
        dashboardName: branding.dashboardName.trim(),
        dashboardLogo: branding.dashboardLogo || "",
      };

      localStorage.setItem(
        BRANDING_STORAGE_KEY,
        JSON.stringify(updatedBranding),
      );

      setBranding(updatedBranding);

      // Notify Navbar, Sidebar and other components
      window.dispatchEvent(new Event("smartstock-branding-updated"));

      setBrandingSuccess("Dashboard name and logo updated successfully.");
    } catch (err) {
      console.error("Branding save error:", err);

      setBrandingError(
        "Failed to save branding settings. LocalStorage may be full.",
      );
    } finally {
      setSavingBranding(false);
    }
  };

  // ================= LOADING UI =================

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2
            size={32}
            className="animate-spin"
            style={{ color: "var(--primary)" }}
          />

          <p style={{ color: "var(--text-secondary)" }}>Loading profile...</p>
        </div>
      </div>
    );
  }

  // ================= MAIN UI =================

  return (
    <div
      className="min-h-screen p-4 md:p-6 lg:p-8"
      style={{
        background: "var(--background)",
        color: "var(--heading)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        {/* ================= PAGE HEADER ================= */}

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">My Profile</h1>

            <p
              className="text-sm mt-2"
              style={{ color: "var(--text-secondary)" }}
            >
              Manage your personal information and dashboard settings.
            </p>
          </div>

          <Link
            to="/admin/dashboard"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all hover:opacity-80"
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              color: "var(--heading)",
            }}
          >
            <ArrowLeft size={17} />
            Back to Dashboard
          </Link>
        </div>

        {/* ================= MAIN GRID ================= */}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* ================= LEFT PROFILE CARD ================= */}

          <div className="lg:col-span-1">
            <div
              className="rounded-2xl p-6 text-center sticky top-6"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                boxShadow: "var(--shadow)",
              }}
            >
              {/* Avatar */}

              <div
                className="w-24 h-24 mx-auto rounded-full flex items-center justify-center text-3xl font-bold mb-4"
                style={{
                  background: "var(--light-beige)",
                  color: "var(--primary)",
                  border: "3px solid var(--champagne)",
                }}
              >
                {formData.fullName
                  ? formData.fullName.charAt(0).toUpperCase()
                  : "A"}
              </div>

              <h2 className="text-xl font-bold break-words">
                {formData.fullName || "Admin"}
              </h2>

              <p
                className="text-sm mt-1 break-all"
                style={{ color: "var(--text-secondary)" }}
              >
                {formData.email}
              </p>

              <div
                className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-full text-xs font-semibold capitalize"
                style={{
                  background: "var(--light-beige)",
                  color: "var(--primary)",
                }}
              >
                <ShieldCheck size={15} />
                {formData.role || "Admin"}
              </div>

              <div
                className="mt-6 pt-5 text-left space-y-4"
                style={{
                  borderTop: "1px solid var(--border)",
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center"
                    style={{
                      background: "var(--light-beige)",
                      color: "var(--primary)",
                    }}
                  >
                    <Mail size={17} />
                  </div>

                  <div className="min-w-0">
                    <p
                      className="text-xs"
                      style={{
                        color: "var(--text-secondary)",
                      }}
                    >
                      Email Address
                    </p>

                    <p className="text-sm font-medium break-all">
                      {formData.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center"
                    style={{
                      background: "var(--light-beige)",
                      color: "var(--primary)",
                    }}
                  >
                    <Phone size={17} />
                  </div>

                  <div>
                    <p
                      className="text-xs"
                      style={{
                        color: "var(--text-secondary)",
                      }}
                    >
                      Phone Number
                    </p>

                    <p className="text-sm font-medium">
                      {formData.phone || "Not provided"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ================= RIGHT CONTENT ================= */}

          <div className="lg:col-span-2 space-y-6">
            {/* ================= PERSONAL INFORMATION ================= */}

            <section
              className="rounded-2xl p-5 md:p-6"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                boxShadow: "var(--shadow)",
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center"
                  style={{
                    background: "var(--light-beige)",
                    color: "var(--primary)",
                  }}
                >
                  <UserRound size={21} />
                </div>

                <div>
                  <h2 className="text-lg font-bold">Personal Information</h2>

                  <p
                    className="text-xs mt-1"
                    style={{
                      color: "var(--text-secondary)",
                    }}
                  >
                    Update your personal details.
                  </p>
                </div>
              </div>

              {success && (
                <div
                  className="flex items-center gap-2 p-3 rounded-xl mb-5 text-sm"
                  style={{
                    background: "rgba(34,197,94,0.10)",
                    color: "#16a34a",
                  }}
                >
                  <CheckCircle2 size={18} />
                  {success}
                </div>
              )}

              {error && (
                <div
                  className="flex items-center gap-2 p-3 rounded-xl mb-5 text-sm"
                  style={{
                    background: "rgba(239,68,68,0.10)",
                    color: "#dc2626",
                  }}
                >
                  <AlertCircle size={18} />
                  {error}
                </div>
              )}

              <form onSubmit={handleSave}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Full Name */}

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Full Name
                    </label>

                    <div className="relative">
                      <UserRound
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2"
                        style={{
                          color: "var(--text-secondary)",
                        }}
                      />

                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className="w-full pl-10 pr-4 py-3 rounded-xl outline-none text-sm"
                        style={{
                          background: "var(--background)",
                          border: "1px solid var(--border)",
                          color: "var(--heading)",
                        }}
                      />
                    </div>
                  </div>

                  {/* Email */}

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Email Address
                    </label>

                    <div className="relative">
                      <Mail
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2"
                        style={{
                          color: "var(--text-secondary)",
                        }}
                      />

                      <input
                        type="email"
                        value={formData.email}
                        disabled
                        className="w-full pl-10 pr-4 py-3 rounded-xl outline-none text-sm opacity-70 cursor-not-allowed"
                        style={{
                          background: "var(--background)",
                          border: "1px solid var(--border)",
                          color: "var(--heading)",
                        }}
                      />
                    </div>

                    <p
                      className="text-xs mt-1"
                      style={{
                        color: "var(--text-secondary)",
                      }}
                    >
                      Email address cannot be changed here.
                    </p>
                  </div>

                  {/* Phone */}

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Phone Number
                    </label>

                    <div className="relative">
                      <Phone
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2"
                        style={{
                          color: "var(--text-secondary)",
                        }}
                      />

                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Enter phone number"
                        className="w-full pl-10 pr-4 py-3 rounded-xl outline-none text-sm"
                        style={{
                          background: "var(--background)",
                          border: "1px solid var(--border)",
                          color: "var(--heading)",
                        }}
                      />
                    </div>
                  </div>

                  {/* Role */}

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Account Role
                    </label>

                    <div className="relative">
                      <ShieldCheck
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2"
                        style={{
                          color: "var(--text-secondary)",
                        }}
                      />

                      <input
                        type="text"
                        value={formData.role}
                        disabled
                        className="w-full pl-10 pr-4 py-3 rounded-xl outline-none text-sm opacity-70 cursor-not-allowed capitalize"
                        style={{
                          background: "var(--background)",
                          border: "1px solid var(--border)",
                          color: "var(--heading)",
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end mt-6">
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-white text-sm font-semibold transition-all hover:opacity-90 disabled:opacity-60"
                    style={{
                      background: "var(--gold-gradient)",
                    }}
                  >
                    {saving ? (
                      <Loader2 size={17} className="animate-spin" />
                    ) : (
                      <Save size={17} />
                    )}

                    {saving ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </form>
            </section>

            {/* ================= DASHBOARD BRANDING ================= */}

            <section
              className="rounded-2xl p-5 md:p-6"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                boxShadow: "var(--shadow)",
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center"
                  style={{
                    background: "var(--light-beige)",
                    color: "var(--primary)",
                  }}
                >
                  <Palette size={21} />
                </div>

                <div>
                  <h2 className="text-lg font-bold">Dashboard Branding</h2>

                  <p
                    className="text-xs mt-1"
                    style={{
                      color: "var(--text-secondary)",
                    }}
                  >
                    Customize your dashboard name and logo.
                  </p>
                </div>
              </div>

              {/* Branding Messages */}

              {brandingSuccess && (
                <div
                  className="flex items-center gap-2 p-3 rounded-xl mb-5 text-sm"
                  style={{
                    background: "rgba(34,197,94,0.10)",
                    color: "#16a34a",
                  }}
                >
                  <CheckCircle2 size={18} />
                  {brandingSuccess}
                </div>
              )}

              {brandingError && (
                <div
                  className="flex items-center gap-2 p-3 rounded-xl mb-5 text-sm"
                  style={{
                    background: "rgba(239,68,68,0.10)",
                    color: "#dc2626",
                  }}
                >
                  <AlertCircle size={18} />
                  {brandingError}
                </div>
              )}

              <form onSubmit={handleSaveBranding}>
                {/* Dashboard Name */}

                <div className="mb-6">
                  <label className="block text-sm font-medium mb-2">
                    Dashboard Name
                  </label>

                  <div className="relative">
                    <Building2
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2"
                      style={{
                        color: "var(--text-secondary)",
                      }}
                    />

                    <input
                      type="text"
                      name="dashboardName"
                      value={branding.dashboardName}
                      onChange={handleBrandingChange}
                      placeholder="Enter dashboard name"
                      className="w-full pl-10 pr-4 py-3 rounded-xl outline-none text-sm"
                      style={{
                        background: "var(--background)",
                        border: "1px solid var(--border)",
                        color: "var(--heading)",
                      }}
                    />
                  </div>

                  <p
                    className="text-xs mt-2"
                    style={{
                      color: "var(--text-secondary)",
                    }}
                  >
                    This name can be displayed in your dashboard navigation and
                    header.
                  </p>
                </div>

                {/* Dashboard Logo */}

                <div>
                  <label className="block text-sm font-medium mb-3">
                    Dashboard Logo
                  </label>

                  <div
                    className="rounded-xl p-5 flex flex-col sm:flex-row items-center gap-5"
                    style={{
                      background: "var(--background)",
                      border: "1px dashed var(--border)",
                    }}
                  >
                    {/* Logo Preview */}

                    <div
                      className="w-28 h-28 shrink-0 rounded-xl flex items-center justify-center overflow-hidden"
                      style={{
                        background: "var(--surface)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      {branding.dashboardLogo ? (
                        <img
                          src={branding.dashboardLogo}
                          alt="Dashboard Logo"
                          className="w-full h-full object-contain p-2"
                        />
                      ) : (
                        <div className="flex flex-col items-center gap-2">
                          <ImagePlus
                            size={30}
                            style={{
                              color: "var(--text-secondary)",
                            }}
                          />

                          <span
                            className="text-xs"
                            style={{
                              color: "var(--text-secondary)",
                            }}
                          >
                            No Logo
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Upload Controls */}

                    <div className="flex-1 text-center sm:text-left">
                      <p className="text-sm font-semibold mb-2">
                        Upload your dashboard logo
                      </p>

                      <p
                        className="text-xs mb-4"
                        style={{
                          color: "var(--text-secondary)",
                        }}
                      >
                        PNG, JPG, JPEG or WebP. Maximum size: 1 MB.
                      </p>

                      <div className="flex flex-wrap justify-center sm:justify-start gap-3">
                        <label
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium cursor-pointer transition-all hover:opacity-80"
                          style={{
                            background: "var(--light-beige)",
                            color: "var(--primary)",
                            border: "1px solid var(--border)",
                          }}
                        >
                          <ImagePlus size={17} />
                          Choose Logo
                          <input
                            type="file"
                            accept="image/png,image/jpeg,image/jpg,image/webp"
                            onChange={handleLogoUpload}
                            className="hidden"
                          />
                        </label>

                        {branding.dashboardLogo && (
                          <button
                            type="button"
                            onClick={handleRemoveLogo}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all hover:opacity-80"
                            style={{
                              background: "rgba(239,68,68,0.10)",
                              color: "#dc2626",
                              border: "1px solid rgba(239,68,68,0.20)",
                            }}
                          >
                            <Trash2 size={16} />
                            Remove Logo
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Save Branding */}

                <div className="flex justify-end mt-6">
                  <button
                    type="submit"
                    disabled={savingBranding}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-white text-sm font-semibold transition-all hover:opacity-90 disabled:opacity-60"
                    style={{
                      background: "var(--gold-gradient)",
                    }}
                  >
                    {savingBranding ? (
                      <Loader2 size={17} className="animate-spin" />
                    ) : (
                      <Save size={17} />
                    )}

                    {savingBranding ? "Saving..." : "Save Branding"}
                  </button>
                </div>
              </form>
            </section>

            {/* ================= CHANGE PASSWORD ================= */}

            <section
              className="rounded-2xl p-5 md:p-6"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                boxShadow: "var(--shadow)",
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center"
                  style={{
                    background: "var(--light-beige)",
                    color: "var(--primary)",
                  }}
                >
                  <LockKeyhole size={21} />
                </div>

                <div>
                  <h2 className="text-lg font-bold">Change Password</h2>

                  <p
                    className="text-xs mt-1"
                    style={{
                      color: "var(--text-secondary)",
                    }}
                  >
                    Keep your account secure with a strong password.
                  </p>
                </div>
              </div>

              {passwordSuccess && (
                <div
                  className="flex items-center gap-2 p-3 rounded-xl mb-5 text-sm"
                  style={{
                    background: "rgba(34,197,94,0.10)",
                    color: "#16a34a",
                  }}
                >
                  <CheckCircle2 size={18} />
                  {passwordSuccess}
                </div>
              )}

              {passwordError && (
                <div
                  className="flex items-center gap-2 p-3 rounded-xl mb-5 text-sm"
                  style={{
                    background: "rgba(239,68,68,0.10)",
                    color: "#dc2626",
                  }}
                >
                  <AlertCircle size={18} />
                  {passwordError}
                </div>
              )}

              <form onSubmit={handleChangePassword}>
                <div className="space-y-5">
                  {/* Current Password */}

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Current Password
                    </label>

                    <div className="relative">
                      <KeyRound
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2"
                        style={{
                          color: "var(--text-secondary)",
                        }}
                      />

                      <input
                        type={showCurrentPassword ? "text" : "password"}
                        name="currentPassword"
                        value={passwordData.currentPassword}
                        onChange={handlePasswordChange}
                        placeholder="Enter current password"
                        className="w-full pl-10 pr-12 py-3 rounded-xl outline-none text-sm"
                        style={{
                          background: "var(--background)",
                          border: "1px solid var(--border)",
                          color: "var(--heading)",
                        }}
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowCurrentPassword(!showCurrentPassword)
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2"
                        style={{
                          color: "var(--text-secondary)",
                        }}
                      >
                        {showCurrentPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* New Password */}

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      New Password
                    </label>

                    <div className="relative">
                      <LockKeyhole
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2"
                        style={{
                          color: "var(--text-secondary)",
                        }}
                      />

                      <input
                        type={showNewPassword ? "text" : "password"}
                        name="newPassword"
                        value={passwordData.newPassword}
                        onChange={handlePasswordChange}
                        placeholder="Enter new password"
                        className="w-full pl-10 pr-12 py-3 rounded-xl outline-none text-sm"
                        style={{
                          background: "var(--background)",
                          border: "1px solid var(--border)",
                          color: "var(--heading)",
                        }}
                      />

                      <button
                        type="button"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2"
                        style={{
                          color: "var(--text-secondary)",
                        }}
                      >
                        {showNewPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Confirm Password */}

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Confirm New Password
                    </label>

                    <div className="relative">
                      <LockKeyhole
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2"
                        style={{
                          color: "var(--text-secondary)",
                        }}
                      />

                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        name="confirmPassword"
                        value={passwordData.confirmPassword}
                        onChange={handlePasswordChange}
                        placeholder="Confirm new password"
                        className="w-full pl-10 pr-12 py-3 rounded-xl outline-none text-sm"
                        style={{
                          background: "var(--background)",
                          border: "1px solid var(--border)",
                          color: "var(--heading)",
                        }}
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2"
                        style={{
                          color: "var(--text-secondary)",
                        }}
                      >
                        {showConfirmPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end mt-6">
                  <button
                    type="submit"
                    disabled={changingPassword}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-white text-sm font-semibold transition-all hover:opacity-90 disabled:opacity-60"
                    style={{
                      background: "var(--gold-gradient)",
                    }}
                  >
                    {changingPassword ? (
                      <Loader2 size={17} className="animate-spin" />
                    ) : (
                      <LockKeyhole size={17} />
                    )}

                    {changingPassword ? "Updating..." : "Update Password"}
                  </button>
                </div>
              </form>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminProfilePage;
