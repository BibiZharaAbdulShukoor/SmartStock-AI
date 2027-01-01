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

export function CatalogPagination({
  page,
  totalPages,
  onPageChange,
  pageSize,
  onPageSizeChange,
}) {
  if (!totalPages) return null;

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <div className="flex w-full flex-col gap-4 rounded-xl border border-[#cbd5c9] bg-[#e9ede5] px-5 py-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <label className={`flex items-center gap-2 text-sm ${mutedText}`}>
        Rows per page
        <select
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--primary)]"
        >
          {[9, 18, 27, 36].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </label>

      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <button
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="rounded-lg border border-[var(--border)] p-2 text-[var(--text-primary)] transition hover:bg-[var(--sidebar-bg)] disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Previous page"
        >
          <ChevronLeft size={17} />
        </button>

        {pages.map((number) => (
          <button
            key={number}
            onClick={() => onPageChange(number)}
            aria-current={page === number ? "page" : undefined}
            className={`min-w-9 rounded-lg border px-3 py-2 text-sm font-semibold transition ${
              page === number
                ? "border-[#3f5345] bg-[#3f5345] text-white shadow-sm"
                : "border-[#cbd5c9] bg-white text-[#252d27] hover:bg-[#e9ede5]"
            }`}
          >
            {number}
          </button>
        ))}

        <button
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className="rounded-lg border border-[var(--border)] p-2 text-[var(--text-primary)] transition hover:bg-[var(--sidebar-bg)] disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Next page"
        >
          <ChevronRight size={17} />
        </button>
      </div>

      <span className={`text-center text-sm ${mutedText}`}>
        Page {page} of {totalPages}
      </span>
    </div>
  );
}
