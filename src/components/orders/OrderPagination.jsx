import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";

const OrderPagination = ({
  currentPage = 1,
  totalPages = 1,
  pageSize = 10,
  totalItems = 0,
  onPageChange,
  onPageSizeChange,
}) => {
  const startItem =
    totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;

  const endItem = Math.min(currentPage * pageSize, totalItems);

  const getVisiblePages = () => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    if (currentPage <= 3) return [1, 2, 3, 4, "...", totalPages];

    if (currentPage >= totalPages - 2) {
      return [
        1,
        "...",
        totalPages - 3,
        totalPages - 2,
        totalPages - 1,
        totalPages,
      ];
    }

    return [
      1,
      "...",
      currentPage - 1,
      currentPage,
      currentPage + 1,
      "...",
      totalPages,
    ];
  };

  const visiblePages = getVisiblePages();

  const buttonBase =
    "flex h-9 min-w-9 items-center justify-center rounded-lg border text-sm font-medium transition";

  return (
    <div className="mt-4 flex flex-col gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-4 shadow-sm sm:px-5 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-[var(--text-secondary)]">
          Showing{" "}
          <span className="font-semibold text-[var(--heading)]">
            {startItem}-{endItem}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-[var(--heading)]">
            {totalItems}
          </span>{" "}
          orders
        </p>

        <div className="flex items-center gap-2">
          <label
            htmlFor="orders-page-size"
            className="whitespace-nowrap text-sm text-[var(--text-secondary)]"
          >
            Rows per page
          </label>

          <select
            id="orders-page-size"
            value={pageSize}
            onChange={(event) =>
              onPageSizeChange?.(Number(event.target.value))
            }
            className="h-9 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 text-sm font-medium text-[var(--heading)] outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/10"
          >
            {[5, 10, 20, 50].map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end">
        <button
          type="button"
          onClick={() => onPageChange?.(currentPage - 1)}
          disabled={currentPage <= 1}
          aria-label="Previous page"
          className={`${buttonBase} gap-1 border-[var(--border)] px-3 text-[var(--heading)] hover:bg-[var(--light-beige)] disabled:cursor-not-allowed disabled:opacity-40`}
        >
          <ChevronLeft size={16} />
          <span className="hidden sm:inline">Previous</span>
        </button>

        <div className="flex items-center gap-1">
          {visiblePages.map((page, index) =>
            page === "..." ? (
              <span
                key={`ellipsis-${index}`}
                className="flex h-9 w-7 items-center justify-center text-[var(--text-secondary)]"
              >
                <MoreHorizontal size={17} />
              </span>
            ) : (
              <button
                key={page}
                type="button"
                onClick={() => onPageChange?.(page)}
                aria-label={`Go to page ${page}`}
                aria-current={currentPage === page ? "page" : undefined}
                className={`${buttonBase} ${
                  currentPage === page
                    ? "border-[var(--primary)] bg-[var(--primary)] text-white shadow-sm"
                    : "border-transparent text-[var(--heading)] hover:border-[var(--border)] hover:bg-[var(--light-beige)]"
                }`}
              >
                {page}
              </button>
            )
          )}
        </div>

        <button
          type="button"
          onClick={() => onPageChange?.(currentPage + 1)}
          disabled={currentPage >= totalPages}
          aria-label="Next page"
          className={`${buttonBase} gap-1 border-[var(--border)] px-3 text-[var(--heading)] hover:bg-[var(--light-beige)] disabled:cursor-not-allowed disabled:opacity-40`}
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default OrderPagination;
