import { RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import { CATEGORIES, COLORS, SIZES } from "../../utils/dressUtils";

const selectClass =
  "w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-3 text-sm text-[var(--heading)] outline-none transition-colors duration-300 focus:border-[var(--primary)]";

export default function DressFilters({
  filters,
  setFilters,
  onReset,
  resultCount,
}) {
  const update = (key, value) =>
    setFilters((current) => ({ ...current, [key]: value }));

  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm transition-colors duration-300">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-[minmax(210px,1.7fr)_repeat(4,minmax(125px,1fr))_auto]">
        {/* Search */}
        <div className="relative">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
          />

          <input
            value={filters.search}
            onChange={(e) => update("search", e.target.value)}
            placeholder="Search dresses..."
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] py-3 pl-11 pr-4 text-sm text-[var(--heading)] outline-none transition-colors duration-300 placeholder:text-[var(--text-secondary)] focus:border-[var(--primary)]"
          />
        </div>

        {/* Category */}
        <select
          value={filters.category}
          onChange={(e) => update("category", e.target.value)}
          className={selectClass}
        >
          <option value="">All Categories</option>
          {CATEGORIES.map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>

        {/* Size */}
        <select
          value={filters.size}
          onChange={(e) => update("size", e.target.value)}
          className={selectClass}
        >
          <option value="">All Sizes</option>
          {SIZES.map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>

        {/* Color */}
        <select
          value={filters.color}
          onChange={(e) => update("color", e.target.value)}
          className={selectClass}
        >
          <option value="">All Colors</option>
          {COLORS.map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>

        {/* Stock */}
        <select
          value={filters.stock}
          onChange={(e) => update("stock", e.target.value)}
          className={selectClass}
        >
          <option value="">All Stock</option>
          <option value="In Stock">In Stock</option>
          <option value="Low Stock">Low Stock</option>
          <option value="Out of Stock">Out of Stock</option>
        </select>

        {/* Filter Button */}
        <button
          type="button"
          onClick={() => update("showFilters", !filters.showFilters)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--primary-hover)]"
        >
          <SlidersHorizontal size={17} />
          Filter
        </button>
      </div>

      {/* Results & Reset */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
        <span>{resultCount} dresses found</span>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 font-semibold text-[var(--primary)] transition-colors hover:text-[var(--primary-hover)]"
        >
          <RotateCcw size={14} />
          Reset filters
        </button>
      </div>
    </section>
  );
}
