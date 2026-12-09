import { AlertTriangle, X } from "lucide-react";

export default function DeleteDressModal({ dress, onCancel, onConfirm }) {
  if (!dress) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-title"
    >
      <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl transition-colors duration-300">
        {/* Header */}
        <div className="mb-4 flex items-start justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-400">
            <AlertTriangle size={24} />
          </div>

          <button
            onClick={onCancel}
            aria-label="Close"
            className="rounded-lg p-2 text-[var(--text-secondary)] transition-colors hover:bg-[var(--light-beige)] hover:text-[var(--heading)]"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <h2
          id="delete-title"
          className="text-xl font-semibold text-[var(--heading)]"
        >
          Delete Dress?
        </h2>

        <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
          Are you sure you want to delete{" "}
          <strong className="font-semibold text-[var(--heading)]">
            {dress.name}
          </strong>
          ? This action cannot be undone.
        </p>

        {/* Actions */}
        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="rounded-xl border border-[var(--border)] px-5 py-2.5 text-sm font-semibold text-[var(--heading)] transition-colors hover:bg-[var(--light-beige)]"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
