﻿import { useEffect, useState } from "react";
import { X, Pencil } from "lucide-react";

const inputClass =
  "mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--heading)] outline-none focus:border-[var(--primary)]";

export default function EditStaffModal({ staff, onClose, onSave }) {
  const [form, setForm] = useState(staff || {});

  useEffect(() => {
    setForm(staff || {});
  }, [staff]);

  if (!staff) return null;

  const update = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const submit = (event) => {
    event.preventDefault();
    onSave(form);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/45 p-4">
      <form
        onSubmit={submit}
        className="my-auto w-full max-w-xl rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
          <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-[var(--heading)]">
            <Pencil size={19} className="text-[var(--primary)]" />
            Edit Staff Member
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-[var(--text-secondary)] hover:bg-[var(--light-beige)]"
          >
            <X size={19} />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">
          {[
            ["name", "Full Name"],
            ["email", "Email"],
            ["phone", "Phone"],
          ].map(([name, label]) => (
            <div key={name}>
              <label className="text-xs font-semibold text-[var(--heading)]">
                {label}
              </label>

              <input
                required
                name={name}
                value={form[name] || ""}
                onChange={update}
                className={inputClass}
              />
            </div>
          ))}

          <div>
            <label className="text-xs font-semibold text-[var(--heading)]">
              Role
            </label>
            <select
              name="role"
              value={form.role || "Staff"}
              onChange={update}
              className={inputClass}
            >
              <option>Admin</option>
              <option>Manager</option>
              <option>Staff</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-[var(--heading)]">
              Department
            </label>
            <select
              name="department"
              value={form.department || "Sales"}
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
              Status
            </label>
            <select
              name="status"
              value={form.status || "Active"}
              onChange={update}
              className={inputClass}
            >
              <option>Active</option>
              <option>Inactive</option>
              <option>On Leave</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end gap-2 border-t border-[var(--border)] px-5 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm text-[var(--heading)] hover:bg-[var(--light-beige)]"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="rounded-xl bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--primary-hover)]"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
