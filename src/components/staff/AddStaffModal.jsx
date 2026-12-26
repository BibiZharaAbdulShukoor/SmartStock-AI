import { useState } from "react";
import { X, UserPlus, Upload } from "lucide-react";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  role: "Staff",
  department: "Sales",
  joinDate: "",
  status: "Active",
  image: "",
  password: "",
  confirmPassword: "",
};

const inputClass =
  "mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--heading)] outline-none transition focus:border-[var(--primary)]";

export default function AddStaffModal({ open, onClose, onSave }) {
  const [form, setForm] = useState(initialForm);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  if (!open) return null;

  const update = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleImage = (event) => {
    const file = event.target.files?.[0];

    if (file) {
      const reader = new FileReader();

      reader.onload = () => {
        const imageUrl = reader.result;

        setPreview(imageUrl);
        setForm((previous) => ({
          ...previous,
          image: imageUrl,
        }));
      };

      reader.readAsDataURL(file);
    }
  };

  const submit = async (event) => {
    event.preventDefault();
    setError("");

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSaving(true);

    try {
      const result = await onSave({
        ...form,
        id: Date.now(),
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        image:
          form.image ||
          `https://ui-avatars.com/api/?name=${encodeURIComponent(form.name)}&background=ead8bd&color=604326`,
      });

      if (result === false) return;

      setForm(initialForm);
      setPreview("");
      setError("");
    } catch (err) {
      setError(err.message || "Could not create staff account.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/45 p-4">
      <form
        onSubmit={submit}
        className="my-auto w-full max-w-2xl rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
      >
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
                Enter the new team member information.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-[var(--text-secondary)] hover:bg-[var(--light-beige)]"
          >
            <X size={19} />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="text-xs font-semibold text-[var(--heading)]">
              Profile Image
            </label>

            <div className="mt-2 flex items-center gap-3">
              {preview ? (
                <img
                  src={preview}
                  alt="Preview"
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
                />
              </label>
            </div>
          </div>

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
            />
          </div>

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
            />
          </div>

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
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-[var(--heading)]">
              Role
            </label>
            <select
              name="role"
              value={form.role}
              onChange={update}
              className={inputClass}
            >
              <option value="Staff">Staff</option>
              <option value="Manager">Manager</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-[var(--heading)]">
              Department
            </label>
            <select
              name="department"
              value={form.department}
              onChange={update}
              className={inputClass}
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
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-[var(--heading)]">
              Status
            </label>
            <select
              name="status"
              value={form.status}
              onChange={update}
              className={inputClass}
            >
              <option>Active</option>
              <option>Inactive</option>
              <option>On Leave</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-[var(--heading)]">
              Password *
            </label>
            <input
              required
              type="password"
              name="password"
              minLength={8}
              autoComplete="new-password"
              value={form.password}
              onChange={update}
              placeholder="At least 8 characters"
              className={inputClass}
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-[var(--heading)]">
              Confirm Password *
            </label>
            <input
              required
              type="password"
              name="confirmPassword"
              minLength={8}
              autoComplete="new-password"
              value={form.confirmPassword}
              onChange={update}
              placeholder="Confirm password"
              className={inputClass}
            />
          </div>

          {error && (
            <p className="sm:col-span-2 rounded-xl bg-red-50 p-3 text-xs text-red-700">
              {error}
            </p>
          )}
        </div>

        <div className="flex justify-end gap-2 border-t border-[var(--border)] px-5 py-4">
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm text-[var(--heading)] hover:bg-[var(--light-beige)]"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? "Creating Account..." : "Save Staff"}
          </button>
        </div>
      </form>
    </div>
  );
}
