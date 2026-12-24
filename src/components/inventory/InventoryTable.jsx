import { useMemo, useState } from "react";
import {
  Search,
  SlidersHorizontal,
  RotateCcw,
  Eye,
  Pencil,
  ChevronLeft,
  ChevronRight,
  Package,
  CheckSquare,
  Square,
} from "lucide-react";

// =====================================
// FORMAT PRICE
// =====================================

const formatPrice = (value) =>
  new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 2,
  }).format(Number(value) || 0);

// =====================================
// DRESS INITIALS
// =====================================

const getDressInitials = (name = "") =>
  name
    .trim()
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();

// =====================================
// DRESS COLORS
// =====================================

const getDressColor = (name = "") => {
  const colors = [
    "bg-[#80778F]",
    "bg-[#293741]",
    "bg-[#AAA9A2]",
    "bg-[#805052]",
    "bg-[#687E70]",
    "bg-[#A58B70]",
  ];

  const index = [...name].reduce(
    (total, char) => total + char.charCodeAt(0),
    0,
  );

  return colors[index % colors.length];
};

// =====================================
// GET ALL DRESS SIZES
// =====================================

const getDressSizes = (dress) => {
  const sizes =
    dress.sizes ??
    dress.sizeOptions ??
    dress.availableSizes ??
    (dress.size ? [dress.size] : []);

  const normalized = Array.isArray(sizes) ? sizes : [sizes];

  return [
    ...new Set(
      normalized
        .map((item) => {
          if (typeof item === "string" || typeof item === "number") {
            return String(item).trim();
          }

          if (item && typeof item === "object") {
            return String(
              item.name ??
                item.label ??
                item.value ??
                item.size ??
                item.sizeName ??
                "",
            ).trim();
          }

          return "";
        })
        .filter(Boolean),
    ),
  ];
};

// =====================================
// GET ALL DRESS COLORS
// =====================================

const getDressColors = (dress) => {
  const colors =
    dress.colors ??
    dress.colorOptions ??
    dress.availableColors ??
    (dress.color ? [dress.color] : []);

  const normalized = Array.isArray(colors) ? colors : [colors];

  return [
    ...new Set(
      normalized
        .map((item) => {
          if (typeof item === "string" || typeof item === "number") {
            return String(item).trim();
          }

          if (item && typeof item === "object") {
            return String(
              item.name ??
                item.label ??
                item.value ??
                item.color ??
                item.colorName ??
                "",
            ).trim();
          }

          return "";
        })
        .filter(Boolean),
    ),
  ];
};

// =====================================
// STOCK STATUS
// =====================================

function getStatus(quantity) {
  const amount = Number(quantity) || 0;

  if (amount <= 0) {
    return {
      label: "Out of Stock",
      className: "bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-300",
    };
  }

  if (amount <= 5) {
    return {
      label: "Low Stock",
      className:
        "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300",
    };
  }

  return {
    label: "In Stock",
    className:
      "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300",
  };
}

// =====================================
// MAIN COMPONENT
// =====================================

export default function InventoryTable({
  dresses = [],
  categories = [],
  searchTerm,
  setSearchTerm,
  filters,
  setFilters,
  sortBy,
  setSortBy,
  onView,
  onUpdate,
  onSelectionChange,
  selectedIds = [],
}) {
  // =====================================
  // STATES
  // =====================================

  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [showFilters, setShowFilters] = useState(false);

  // =====================================
  // SELECTION
  // =====================================

  const updateSelection = (ids) => {
    onSelectionChange?.(ids);
  };

  const resetPage = () => setCurrentPage(1);

  const handleSearch = (value) => {
    setSearchTerm(value);
    resetPage();
  };

  const handleFilterChange = (key, value) => {
    setFilters((current) => ({
      ...current,
      [key]: value,
    }));

    resetPage();
  };

  const handleSortChange = (value) => {
    setSortBy(value);
    resetPage();
  };

  // =====================================
  // RESET
  // =====================================

  const handleReset = () => {
    setSearchTerm("");

    setFilters({
      category: "all",
      status: "all",
      minQuantity: "",
      maxQuantity: "",
    });

    setSortBy("newest");

    updateSelection([]);
    resetPage();
  };

  // =====================================
  // PAGINATION
  // =====================================

  const totalRecords = dresses.length;

  const totalPages = Math.max(1, Math.ceil(totalRecords / rowsPerPage));

  const safePage = Math.min(currentPage, totalPages);

  const startIndex = (safePage - 1) * rowsPerPage;

  const visibleDresses = dresses.slice(startIndex, startIndex + rowsPerPage);

  // =====================================
  // SELECT ALL
  // =====================================

  const allVisibleSelected =
    visibleDresses.length > 0 &&
    visibleDresses.every((dress) => selectedIds.includes(String(dress.id)));

  const toggleSelectAll = () => {
    if (allVisibleSelected) {
      const visibleIds = new Set(
        visibleDresses.map((dress) => String(dress.id)),
      );

      updateSelection(selectedIds.filter((id) => !visibleIds.has(id)));

      return;
    }

    const combined = new Set([
      ...selectedIds,
      ...visibleDresses.map((dress) => String(dress.id)),
    ]);

    updateSelection([...combined]);
  };

  // =====================================
  // SELECT SINGLE DRESS
  // =====================================

  const toggleDress = (id) => {
    const key = String(id);

    if (selectedIds.includes(key)) {
      updateSelection(selectedIds.filter((item) => item !== key));
    } else {
      updateSelection([...selectedIds, key]);
    }
  };

  // =====================================
  // PAGE NUMBERS
  // =====================================

  const pageNumbers = useMemo(
    () => Array.from({ length: totalPages }, (_, index) => index + 1),
    [totalPages],
  );

  // =====================================
  // RENDER
  // =====================================

  return (
    <section className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
      {/* TABLE HEADER */}

      <div className="space-y-4 border-b border-[var(--border)] p-4 sm:p-5">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold text-[var(--heading)]">
              Stock Details
            </h2>

            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Manage and monitor your dress inventory.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowFilters((value) => !value)}
              className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition ${
                showFilters
                  ? "border-[#5F6F5C] bg-[#5F6F5C]/10 text-[#5F6F5C]"
                  : "border-[var(--border)] text-[var(--heading)] hover:bg-[var(--background)]"
              }`}
            >
              <SlidersHorizontal size={16} />
              Filters
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-3 py-2 text-sm text-[var(--text-secondary)] transition hover:bg-[var(--background)]"
            >
              <RotateCcw size={15} />
              Reset
            </button>
          </div>
        </div>

        {/* SEARCH */}

        <div className="relative">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
          />

          <input
            type="text"
            value={searchTerm}
            onChange={(event) => handleSearch(event.target.value)}
            placeholder="Search by dress name or SKU..."
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] py-3 pl-10 pr-4 text-sm text-[var(--heading)] outline-none transition placeholder:text-[var(--text-secondary)] focus:border-[#5F6F5C]"
          />
        </div>

        {/* FILTERS */}

        {showFilters && (
          <div className="grid grid-cols-1 gap-3 rounded-xl bg-[var(--background)] p-4 sm:grid-cols-2 xl:grid-cols-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">
                Category
              </label>

              <select
                value={filters.category}
                onChange={(event) =>
                  handleFilterChange("category", event.target.value)
                }
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--heading)] outline-none"
              >
                <option value="all">All Categories</option>

                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">
                Stock Status
              </label>

              <select
                value={filters.status}
                onChange={(event) =>
                  handleFilterChange("status", event.target.value)
                }
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--heading)] outline-none"
              >
                <option value="all">All Statuses</option>
                <option value="in-stock">In Stock</option>
                <option value="low-stock">Low Stock</option>
                <option value="out-of-stock">Out of Stock</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">
                Minimum Quantity
              </label>

              <input
                type="number"
                min="0"
                value={filters.minQuantity}
                onChange={(event) =>
                  handleFilterChange("minQuantity", event.target.value)
                }
                placeholder="Minimum"
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--heading)] outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">
                Maximum Quantity
              </label>

              <input
                type="number"
                min="0"
                value={filters.maxQuantity}
                onChange={(event) =>
                  handleFilterChange("maxQuantity", event.target.value)
                }
                placeholder="Maximum"
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--heading)] outline-none"
              />
            </div>
          </div>
        )}

        {/* SORTING */}

        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <p className="text-xs text-[var(--text-secondary)]">
            {selectedIds.length > 0
              ? `${selectedIds.length} dress(es) selected`
              : `${totalRecords} dress(es) found`}
          </p>

          <div className="flex items-center gap-2">
            <label className="whitespace-nowrap text-xs text-[var(--text-secondary)]">
              Sort by:
            </label>

            <select
              value={sortBy}
              onChange={(event) => handleSortChange(event.target.value)}
              className="max-w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--heading)] outline-none"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="quantity-high">Quantity: High to Low</option>
              <option value="quantity-low">Quantity: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="price-low">Price: Low to High</option>
              <option value="name-a-z">Name: A to Z</option>
              <option value="name-z-a">Name: Z to A</option>
            </select>
          </div>
        </div>
      </div>

      {/* INVENTORY TABLE */}

      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[950px] border-collapse text-left">
          <thead className="bg-[var(--background)]">
            <tr className="text-xs font-semibold uppercase tracking-wide text-[var(--text-secondary)]">
              <th className="w-12 px-4 py-4">
                <button
                  type="button"
                  onClick={toggleSelectAll}
                  aria-label="Select all visible dresses"
                  className="text-[#5F6F5C]"
                >
                  {allVisibleSelected ? (
                    <CheckSquare size={18} />
                  ) : (
                    <Square size={18} />
                  )}
                </button>
              </th>

              <th className="px-3 py-4">Dress</th>
              <th className="px-3 py-4">Category</th>
              <th className="px-3 py-4">Size / Color</th>
              <th className="px-3 py-4">Price</th>
              <th className="px-3 py-4">Quantity</th>
              <th className="px-3 py-4">Stock Status</th>
              <th className="px-4 py-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[var(--border)]">
            {visibleDresses.map((dress) => {
              const status = getStatus(dress.quantity);

              const isSelected = selectedIds.includes(String(dress.id));

              const sizes = getDressSizes(dress);
              const colors = getDressColors(dress);

              return (
                <tr
                  key={dress.id}
                  className={`transition hover:bg-[var(--background)] ${
                    isSelected ? "bg-[#5F6F5C]/5" : ""
                  }`}
                >
                  {/* CHECKBOX */}

                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggleDress(dress.id)}
                      aria-label={`Select ${dress.name}`}
                      className="text-[#5F6F5C]"
                    >
                      {isSelected ? (
                        <CheckSquare size={18} />
                      ) : (
                        <Square size={18} />
                      )}
                    </button>
                  </td>

                  {/* DRESS NAME */}

                  <td className="px-3 py-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-lg text-sm font-bold text-white shadow-sm ${getDressColor(
                          dress.name,
                        )}`}
                      >
                        {getDressInitials(dress.name)}
                      </div>

                      <div className="min-w-0">
                        <p className="font-semibold text-[var(--heading)]">
                          {dress.name}
                        </p>

                        <p className="mt-1 text-xs text-[var(--text-secondary)]">
                          {dress.sku || "No SKU"}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* CATEGORY */}

                  <td className="px-3 py-3 text-sm text-[var(--heading)]">
                    {dress.category || "—"}
                  </td>

                  {/* ALL SIZES / COLORS */}

                  <td className="px-3 py-3">
                    <div className="max-w-[220px]">
                      <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-[var(--text-secondary)]">
                        Sizes
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {sizes.length > 0 ? (
                          sizes.map((size, index) => (
                            <span
                              key={`size-${index}`}
                              className="rounded-md border border-[var(--border)] bg-[var(--background)] px-2 py-1 text-xs font-medium text-[var(--heading)]"
                            >
                              {size}
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-[var(--text-secondary)]">
                            No Size
                          </span>
                        )}
                      </div>

                      <p className="mb-1 mt-2 text-[10px] font-semibold uppercase tracking-wide text-[var(--text-secondary)]">
                        Colors
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {colors.length > 0 ? (
                          colors.map((color, index) => (
                            <span
                              key={`color-${index}`}
                              className="rounded-md bg-[var(--light-beige)] px-2 py-1 text-xs font-medium text-[var(--heading)]"
                            >
                              {color}
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-[var(--text-secondary)]">
                            No Color
                          </span>
                        )}
                      </div>
                    </div>
                  </td>

                  {/* PRICE */}

                  <td className="px-3 py-3 text-sm font-medium text-[var(--heading)]">
                    ${formatPrice(dress.price)}
                  </td>

                  {/* QUANTITY */}

                  <td className="px-3 py-3 text-sm font-semibold text-[var(--heading)]">
                    {Number(dress.quantity) || 0}
                  </td>

                  {/* STATUS */}

                  <td className="px-3 py-3">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${status.className}`}
                    >
                      {status.label}
                    </span>
                  </td>

                  {/* ACTIONS */}

                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => onView?.(dress)}
                        title="View inventory details"
                        className="rounded-lg border border-[var(--border)] p-2 text-[var(--text-secondary)] transition hover:border-[#5F6F5C] hover:bg-[#5F6F5C]/10 hover:text-[#5F6F5C]"
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        type="button"
                        onClick={() => onUpdate?.(dress)}
                        title="Edit dress"
                        className="rounded-lg border border-[var(--border)] p-2 text-[var(--text-secondary)] transition hover:border-[#5F6F5C] hover:bg-[#5F6F5C]/10 hover:text-[#5F6F5C]"
                      >
                        <Pencil size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}

            {/* EMPTY STATE */}

            {visibleDresses.length === 0 && (
              <tr>
                <td colSpan="8" className="px-4 py-14 text-center">
                  <Package
                    size={34}
                    className="mx-auto mb-3 text-[var(--text-secondary)]"
                  />

                  <p className="font-medium text-[var(--heading)]">
                    No dresses found
                  </p>

                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    Try changing your search or filter settings.
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}

      <div className="flex flex-col justify-between gap-4 border-t border-[var(--border)] bg-[var(--surface)] px-4 py-4 sm:flex-row sm:items-center">
        {/* ROWS PER PAGE */}

        <div className="flex items-center gap-3">
          <span className="text-xs font-medium text-[var(--text-secondary)]">
            Rows per page
          </span>

          <select
            value={rowsPerPage}
            onChange={(event) => {
              setRowsPerPage(Number(event.target.value));
              setCurrentPage(1);
            }}
            className="cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-xs font-semibold text-[var(--heading)] outline-none transition focus:border-[#5F6F5C]"
          >
            {[5, 10, 20, 50].map((amount) => (
              <option key={amount} value={amount}>
                {amount}
              </option>
            ))}
          </select>
        </div>

        {/* PAGINATION INFO */}

        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-[var(--text-secondary)]">
            Showing{" "}
            <span className="font-semibold text-[var(--heading)]">
              {totalRecords === 0 ? 0 : startIndex + 1}
            </span>{" "}
            to{" "}
            <span className="font-semibold text-[var(--heading)]">
              {Math.min(startIndex + rowsPerPage, totalRecords)}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-[var(--heading)]">
              {totalRecords}
            </span>{" "}
            dresses
          </p>

          {/* PAGE BUTTONS */}

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--heading)] transition hover:border-[#5F6F5C] hover:bg-[#5F6F5C]/10 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Previous page"
            >
              <ChevronLeft size={17} />
            </button>

            {pageNumbers.map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => setCurrentPage(page)}
                aria-current={safePage === page ? "page" : undefined}
                className={`flex h-9 min-w-9 items-center justify-center rounded-lg px-3 text-xs font-semibold transition ${
                  safePage === page
                    ? "bg-[#5F6F5C] text-white shadow-sm"
                    : "border border-transparent text-[var(--heading)] hover:border-[var(--border)] hover:bg-[var(--background)]"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              disabled={safePage === totalPages || totalRecords === 0}
              onClick={() =>
                setCurrentPage((page) => Math.min(totalPages, page + 1))
              }
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--heading)] transition hover:border-[#5F6F5C] hover:bg-[#5F6F5C]/10 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Next page"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
