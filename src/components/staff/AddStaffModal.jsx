﻿import { useState } from "react";
import { X, UserPlus, Upload, Eye, EyeOff } from "lucide-react";

const initialForm = {
  name: "",
  email: "",
  password: "",
  phone: "",
  role: "Staff",
  department: "Sales",
  joinDate: "",
  status: "Active",
  image: "",
};

const inputClass =
  "mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--heading)] outline-none transition focus:border-[var(--primary)]";

export default function AddStaffModal({ open, onClose, onSave }) {
  const [form, setForm] = useState(initialForm);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  if (!open) return null;

  const update = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleImage = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      return;
    }

    const imageUrl = URL.createObjectURL(file);

    setPreview(imageUrl);

    setForm((previous) => ({
      ...previous,
      image: imageUrl,
    }));
  };

  const resetForm = () => {
    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setForm(initialForm);
    setPreview("");
    setError("");
    setShowPassword(false);
  };

  const submit = async (event) => {
    event.preventDefault();

    if (loading) return;

    const name = form.name.trim();
    const email = form.email.trim().toLowerCase();
    const password = form.password;

    if (!name || !email || !form.phone.trim() || !form.joinDate) {
      setError("Please fill in all required fields.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (form.role !== "Staff" && form.role !== "Manager") {
      setError("Invalid staff role.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await onSave({
        ...form,
        name,
        email,
        password,
        role: form.role,
        status: form.status,
        id: Date.now(),
        image:
          form.image ||
          `https://ui-avatars.com/api/?name=${encodeURIComponent(
            name,
          )}&background=ead8bd&color=604326`,
      });

      resetForm();
    } catch (err) {
      let message = "Failed to create staff account. Please try again.";

      if (err?.code === "auth/email-already-in-use") {
        message = "This email already has a Firebase account.";
      } else if (err?.code === "auth/invalid-email") {
        message = "Please enter a valid email address.";
      } else if (err?.code === "auth/weak-password") {
        message = "Password must contain at least 6 characters.";
      } else if (err?.message) {
        message = err.message;
      }

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (loading) return;

    resetForm();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/45 p-4">
      <form
        onSubmit={submit}
        className="my-auto w-full max-w-2xl rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="rounded-xl bg-[var(--light-beige)] p-2 text-[var(--primary)]">
              <UserPlus size={22} />
            </span>

            <div>
              <h2 className="font-serif text-xl font-bold text-[var(--heading)]">
                Add New Staff
              </h2>

              <p className="text-xs text-[var(--text-secondary)]">
                Create a new staff account.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            disabled={loading}
            className="rounded-lg p-2 text-[var(--text-secondary)] hover:bg-[var(--light-beige)] disabled:opacity-50"
          >
            <X size={19} />
          </button>
        </div>

        {/* Form Fields */}
        <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">
          {/* Profile Image */}
          <div className="sm:col-span-2">
            <label className="text-xs font-semibold text-[var(--heading)]">
              Profile Image
            </label>

            <div className="mt-2 flex items-center gap-3">
              {preview ? (
                <img
                  src={preview}
                  alt="Profile Preview"
                  className="h-16 w-16 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--light-beige)] text-[var(--primary)]">
                  <Upload size={23} />
                </div>
              )}

              <label className="cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-semibold text-[var(--primary)] hover:bg-[var(--light-beige)]">
                Upload Image
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImage}
                  className="hidden"
                  disabled={loading}
                />
              </label>
            </div>
          </div>

          {/* Full Name */}
          <div>
            <label className="text-xs font-semibold text-[var(--heading)]">
              Full Name *
            </label>

            <input
              required
              name="name"
              value={form.name}
              onChange={update}
              placeholder="Enter full name"
              className={inputClass}
              disabled={loading}
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-xs font-semibold text-[var(--heading)]">
              Email *
            </label>

            <input
              required
              type="email"
              name="email"
              value={form.email}
              onChange={update}
              placeholder="staff@example.com"
              className={inputClass}
              disabled={loading}
            />
          </div>

          {/* Password */}
          <div className="sm:col-span-2">
            <label className="text-xs font-semibold text-[var(--heading)]">
              Initial Password *
            </label>

            <div className="relative">
              <input
                required
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={update}
                placeholder="Enter password (minimum 6 characters)"
                minLength={6}
                autoComplete="new-password"
                className={`${inputClass} pr-11`}
                disabled={loading}
              />

              <button
                type="button"
                onClick={() => setShowPassword((previous) => !previous)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
                disabled={loading}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              This password will be used by the staff member to log in.
            </p>
          </div>

          {/* Phone */}
          <div>
            <label className="text-xs font-semibold text-[var(--heading)]">
              Phone *
            </label>

            <input
              required
              name="phone"
              value={form.phone}
              onChange={update}
              placeholder="+93 70 000 0000"
              className={inputClass}
              disabled={loading}
            />
          </div>

          {/* Role */}
          <div>
            <label className="text-xs font-semibold text-[var(--heading)]">
              Role
            </label>

            <select
              name="role"
              value={form.role}
              onChange={update}
              className={inputClass}
              disabled={loading}
            >
              <option>Staff</option>
              <option>Manager</option>
            </select>
          </div>

          {/* Department */}
          <div>
            <label className="text-xs font-semibold text-[var(--heading)]">
              Department
            </label>

            <select
              name="department"
              value={form.department}
              onChange={update}
              className={inputClass}
              disabled={loading}
            >
              <option>Management</option>
              <option>Sales</option>
              <option>Inventory</option>
              <option>Operations</option>
              <option>Customer Support</option>
              <option>Warehouse</option>
              <option>Marketing</option>
            </select>
          </div>

          {/* Join Date */}
          <div>
            <label className="text-xs font-semibold text-[var(--heading)]">
              Join Date *
            </label>

            <input
              required
              type="date"
              name="joinDate"
              value={form.joinDate}
              onChange={update}
              className={inputClass}
              disabled={loading}
            />
          </div>

          {/* Status */}
          <div>
            <label className="text-xs font-semibold text-[var(--heading)]">
              Status
            </label>

            <select
              name="status"
              value={form.status}
              onChange={update}
              className={inputClass}
              disabled={loading}
            >
              <option>Active</option>
              <option>Inactive</option>
              <option>On Leave</option>
            </select>
          </div>

          {/* Error Message */}
          {error && (
            <div className="sm:col-span-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* Info */}
          <p className="sm:col-span-2 rounded-xl bg-[var(--light-beige)] p-3 text-xs leading-5 text-[var(--text-secondary)]">
            The staff account will be created in Firebase Authentication and the
            staff profile will be saved in Firestore. Admin access cannot be
            assigned from this form.
          </p>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-2 border-t border-[var(--border)] px-5 py-4">
          <button
            type="button"
            onClick={handleClose}
            disabled={loading}
            className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm text-[var(--heading)] hover:bg-[var(--light-beige)] disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="rounded-xl bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Creating Account..." : "Create Staff Account"}
          </button>
        </div>
      </form>
    </div>
  );
}
