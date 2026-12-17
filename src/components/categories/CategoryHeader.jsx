import { Plus, LayoutGrid } from "lucide-react";

export default function CategoryHeader({ onAdd }) {
  return (
    <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--light-beige)] text-[var(--primary)] transition-colors duration-300">
          <LayoutGrid size={38} />
        </div>

        <div>
          <h1 className="font-serif text-3xl font-semibold text-[var(--heading)] sm:text-4xl">
            {onAdd ? "Category List" : "Categories Management"}
          </h1>

          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            {onAdd
              ? "View and manage all your dress categories."
              : "Organize your dresses by category for better management."}
          </p>
        </div>
      </div>

      {onAdd && (
        <button
          type="button"
          onClick={onAdd}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--primary-hover)]"
        >
          <Plus size={19} />
          Add New Category
        </button>
      )}
    </div>
  );
}
