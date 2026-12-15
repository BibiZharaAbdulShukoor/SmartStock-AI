import { ChevronLeft, ChevronRight } from "lucide-react";

export default function StaffPagination({
  currentPage,
  totalPages,
  pageSize,
  setPageSize,
  onPageChange,
  totalItems,
}) {
  const start = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;

  const end = Math.min(currentPage * pageSize, totalItems);

  return (
    <div className="flex flex-col gap-3 border-t border-[var(--border)] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-xs font-medium text-[var(--text-secondary)]">
        Showing {start}–{end} of {totalItems} staff members
      </p>

      <div className="flex flex-wrap items-center gap-2">
        <button
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="rounded-lg border border-[var(--border)] px-3 py-2 text-xs text-[var(--heading)] hover:bg-[var(--light-beige)] disabled:opacity-40"
        >
          Previous
        </button>

        {Array.from({ length: totalPages }, (_, index) => index + 1).map(
          (page) => (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`h-8 min-w-8 rounded-lg px-2 text-xs font-semibold ${
                currentPage === page
                  ? "bg-[var(--primary)] text-white"
                  : "border border-[var(--border)] text-[var(--heading)] hover:bg-[var(--light-beige)]"
              }`}
            >
              {page}
            </button>
          ),
        )}

        <button
          disabled={currentPage === totalPages || totalPages === 0}
          onClick={() => onPageChange(currentPage + 1)}
          className="flex items-center gap-1 rounded-lg border border-[var(--border)] px-3 py-2 text-xs text-[var(--heading)] hover:bg-[var(--light-beige)] disabled:opacity-40"
        >
          Next
          <ChevronRight size={14} />
        </button>

        <select
          value={pageSize}
          onChange={(event) => {
            setPageSize(Number(event.target.value));
            onPageChange(1);
          }}
          className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-2 py-2 text-xs text-[var(--heading)] outline-none"
        >
          <option value={8}>8 / page</option>
          <option value={10}>10 / page</option>
          <option value={20}>20 / page</option>
        </select>
      </div>
    </div>
  );
}
