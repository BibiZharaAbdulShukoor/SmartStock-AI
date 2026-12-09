import { ChevronRight } from "lucide-react";

export default function CategoryPagination({
  page,
  setPage,
  totalPages,
  pageSize,
  setPageSize,
  totalItems,
}) {
  const start = totalItems === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalItems);

  return (
    <div className="flex flex-col items-center justify-between gap-4 border-t border-[var(--border)] px-4 py-4 transition-colors duration-300 sm:flex-row">
      <p className="text-sm text-[var(--text-secondary)]">
        Showing {start}–{end} of {totalItems} categories
      </p>

      <div className="flex flex-wrap items-center gap-2">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--heading)] transition hover:bg-[var(--light-beige)] disabled:opacity-40"
        >
          Previous
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
          <button
            key={number}
            onClick={() => setPage(number)}
            className={`h-9 min-w-9 rounded-lg px-3 text-sm font-semibold transition ${
              page === number
                ? "bg-[var(--primary)] text-white"
                : "border border-[var(--border)] bg-[var(--surface)] text-[var(--heading)] hover:bg-[var(--light-beige)]"
            }`}
          >
            {number}
          </button>
        ))}

        <button
          disabled={page === totalPages || totalPages === 0}
          onClick={() => setPage(page + 1)}
          className="flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--heading)] transition hover:bg-[var(--light-beige)] disabled:opacity-40"
        >
          Next <ChevronRight size={15} />
        </button>

        <select
          value={pageSize}
          onChange={(e) => {
            setPageSize(Number(e.target.value));
            setPage(1);
          }}
          className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--heading)] outline-none transition-colors focus:border-[var(--primary)]"
        >
          <option value={5}>5 / page</option>
          <option value={10}>10 / page</option>
          <option value={20}>20 / page</option>
        </select>
      </div>
    </div>
  );
}
