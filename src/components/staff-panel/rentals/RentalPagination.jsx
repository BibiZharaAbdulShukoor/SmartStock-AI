import { ChevronLeft, ChevronRight } from "lucide-react";

export default function RentalPagination({
  page = 1,
  totalItems = 0,
  pageSize = 6,
  onPageChange,
  onPageSizeChange,
}) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const first = totalItems ? (currentPage - 1) * pageSize + 1 : 0;
  const last = Math.min(currentPage * pageSize, totalItems);

  const buttonClass =
    "rental-page-button inline-flex min-h-9 min-w-9 items-center justify-center rounded-lg border border-[var(--border)] px-2 text-sm disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div className="rental-pagination-enter flex flex-col gap-4 border-t border-[var(--border)] p-4 lg:flex-row lg:items-center lg:justify-between">
      <style>{`
        @keyframes rentalPaginationEnter {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .rental-pagination-enter {
          animation: rentalPaginationEnter 0.4s ease-out both;
        }

        .rental-page-button {
          transition:
            background-color 0.2s ease,
            color 0.2s ease,
            border-color 0.2s ease,
            transform 0.2s ease;
        }

        .rental-page-button:not(:disabled):hover {
          transform: translateY(-2px);
          border-color: var(--primary);
        }

        .rental-page-button:not(:disabled):active {
          transform: scale(0.95);
        }

        @media (prefers-reduced-motion: reduce) {
          .rental-pagination-enter,
          .rental-page-button {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <p className="text-sm text-[var(--text-secondary)]">
        Showing {first}–{last} of {totalItems} rentals
      </p>

      <label className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
        Rows per page
        <select
          value={pageSize}
          onChange={(event) => {
            onPageSizeChange?.(Number(event.target.value));
            onPageChange?.(1);
          }}
          className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2 py-2 text-[var(--heading)] transition-colors focus:border-[var(--primary)] focus:outline-none"
        >
          {[6, 8, 12, 16].map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </label>

      <nav
        aria-label="Rental pagination"
        className="flex flex-wrap items-center gap-1"
      >
        <button
          type="button"
          aria-label="Previous page"
          disabled={currentPage === 1}
          onClick={() => onPageChange?.(currentPage - 1)}
          className={buttonClass}
        >
          <ChevronLeft size={18} />
        </button>

        {Array.from({ length: totalPages }, (_, index) => index + 1).map(
          (number) => (
            <button
              key={number}
              type="button"
              aria-current={number === currentPage ? "page" : undefined}
              onClick={() => onPageChange?.(number)}
              className={`${buttonClass} ${
                number === currentPage
                  ? "bg-[var(--primary)] text-white"
                  : "bg-[var(--surface)] text-[var(--heading)]"
              }`}
            >
              {number}
            </button>
          )
        )}

        <button
          type="button"
          aria-label="Next page"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange?.(currentPage + 1)}
          className={buttonClass}
        >
          <ChevronRight size={18} />
        </button>
      </nav>
    </div>
  );
}
