import { AlertTriangle, X } from "lucide-react";

export default function DeleteCategoryModal({ category, onClose, onConfirm }) {
  if (!category) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl transition-colors duration-300">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-400">
            <AlertTriangle size={24} />
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 transition hover:bg-[var(--light-beige)]"
            aria-label="Close modal"
          >
            <X size={20} className="text-[var(--text-secondary)]" />
          </button>
        </div>

        <h2 className="text-xl font-semibold text-[var(--heading)]">
          Delete Category?
        </h2>

        <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
          Are you sure you want to delete
          <strong className="text-[var(--heading)]"> {category.name}</strong>?
          This action cannot be undone.
        </p>

        <p className="mt-3 rounded-lg bg-orange-50 p-3 text-xs text-orange-700 dark:bg-orange-950/30 dark:text-orange-300">
          Note: Before deleting a category, its associated dresses should be
          checked.
        </p>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[var(--border)] px-5 py-2.5 text-sm font-semibold text-[var(--text-secondary)] transition hover:bg-[var(--light-beige)]"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
