import {
  Plus,
  Download,
  Search,
  SlidersHorizontal,
  Heart,
  Eye,
  Pencil,
  Trash2,
  X,
  Package,
  Shirt,
  Layers,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Sparkles,
  RotateCcw,
} from "lucide-react";
import { panelClass, mutedText } from "./catalogStyles";

export function CatalogToolbar({
  search,
  setSearch,
  category,
  setCategory,
  size,
  setSize,
  color,
  setColor,
  stock,
  setStock,
  sort,
  setSort,
  categories = [],
  sizes = [],
  colors = [],
  onReset,
}) {
  const selectClass =
    "w-full min-w-0 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-3 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--primary)]";

  return (
    <div className={`${panelClass} space-y-4 p-4 sm:p-5`}>
      <div className="relative">
        <Search
          size={18}
          className={`absolute left-3 top-1/2 -translate-y-1/2 ${mutedText}`}
        />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search dresses by name..."
          className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] py-3 pl-10 pr-4 text-sm outline-none focus:border-[var(--primary)]"
        />
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className={selectClass}
        >
          <option value="">All Categories</option>
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={size}
          onChange={(e) => setSize(e.target.value)}
          className={selectClass}
        >
          <option value="">All Sizes</option>
          {sizes.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={color}
          onChange={(e) => setColor(e.target.value)}
          className={selectClass}
        >
          <option value="">All Colors</option>
          {colors.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          className={selectClass}
        >
          <option value="">All Stock</option>
          <option value="In Stock">In Stock</option>
          <option value="Low Stock">Low Stock</option>
          <option value="Out of Stock">Out of Stock</option>
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className={selectClass}
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="name-az">Name: A to Z</option>
          <option value="name-za">Name: Z to A</option>
          <option value="popular">Most Popular</option>
        </select>
      </div>

      <div className="flex items-center justify-between border-t border-[var(--border)] pt-3">
        <p className={`flex items-center gap-2 text-xs ${mutedText}`}>
          <SlidersHorizontal size={14} /> Refine your collection
        </p>
        <button
          onClick={onReset}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--primary)] hover:underline"
        >
          <RotateCcw size={13} /> Reset filters
        </button>
      </div>
    </div>
  );
}
