import { Trash2, X } from "lucide-react";

export default function DeleteStaffModal({ staff, onClose, onConfirm }) {
  if (!staff) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/45 p-4">
      <div
        role="dialog"
        aria-modal="true"
        className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-400">
            <Trash2 size={24} />
          </span>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-[var(--text-secondary)] hover:bg-[var(--light-beige)]"
          >
            <X size={18} />
          </button>
        </div>

        <h2 className="mt-4 font-serif text-xl font-bold text-[var(--heading)]">
          Delete Staff Member?
        </h2>

        <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
          Are you sure you want to delete{" "}
          <b className="text-[var(--heading)]">{staff.name}</b> from this sample
          staff list? This action cannot be undone.
        </p>

        <div className="mt-5 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm text-[var(--heading)] hover:bg-[var(--light-beige)]"
          >
            Cancel
          </button>

          <button
            onClick={() => onConfirm(staff.id)}
            className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
          >
            Confirm Delete
          </button>
        </div>
      </div>
    </div>
  );
}
