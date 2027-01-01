import { BellRing } from "lucide-react";

export default function NotificationEmptyState({ search, onClear }) {
  return (
    <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
      <div className="grid size-16 place-items-center rounded-2xl bg-[var(--light-beige)] text-[var(--primary)]">
        <BellRing size={30} />
      </div>
      <h3 className="mt-4 font-semibold text-[var(--heading)]">
        No notifications found
      </h3>
      <p className="mt-1 max-w-sm text-sm text-[var(--text-secondary)]">
        {search
          ? "No notifications match your search. Try another keyword."
          : "There are no notifications in this category right now."}
      </p>
      <button
        type="button"
        onClick={onClear}
        className="mt-4 rounded-xl border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--primary)] hover:bg-[var(--light-beige)]"
      >
        Clear filters
      </button>
    </div>
  );
}
