import { Users } from "lucide-react";

export default function CustomerEmptyState({ onAdd, hasFilters = false }) {
  return (
    <div className="flex flex-col items-center justify-center p-10 text-center">
      <Users size={28} className="mb-3 text-[#5f6f5c]" />

      <h3 className="font-semibold text-[var(--heading)]">
        {hasFilters ? "No matching customers" : "No customers yet"}
      </h3>

      <p className="mt-2 text-sm text-[var(--text-secondary)]">
        {hasFilters ? "Try changing your filters." : "Add your first customer."}
      </p>

      {!hasFilters && onAdd && (
        <button
          type="button"
          onClick={onAdd}
          className="mt-4 rounded-xl bg-[#5f6f5c] px-5 py-2 text-white"
        >
          Add New Customer
        </button>
      )}
    </div>
  );
}