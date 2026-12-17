import { useMemo, useState } from "react";
import { Plus, Shirt, ChevronLeft, ChevronRight, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

import useDresses from "../../hooks/useDresses";
import useNotifications from "../../hooks/useNotifications";

import DressFilters from "../../components/dresses/DressFilters";
import DressTable from "../../components/dresses/DressTable";
import DressSummaryCards from "../../components/dresses/DressSummaryCards";
import DeleteDressModal from "../../components/dresses/DeleteDressModal";

const PAGE_SIZE = 6;

export default function DressManagement() {
  const { dresses, deleteDress, deleteMany } = useDresses();
  const { addNotification } = useNotifications();

  const [filters, setFilters] = useState({
    search: "",
    category: "",
    size: "",
    color: "",
    stock: "",
    showFilters: false,
  });

  const [selectedIds, setSelectedIds] = useState([]);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [page, setPage] = useState(1);

  // Filter dresses
  const filtered = useMemo(
    () =>
      dresses.filter((dress) => {
        const term = filters.search.trim().toLowerCase();

        const matchesSearch =
          !term ||
          [dress.name, dress.category, dress.color, dress.sku].some((value) =>
            String(value || "")
              .toLowerCase()
              .includes(term),
          );

        const matchesCategory =
          !filters.category || dress.category === filters.category;

        const matchesSize = !filters.size || dress.size === filters.size;

        const matchesColor = !filters.color || dress.color === filters.color;

        const quantity = Number(dress.quantity);

        const status =
          quantity <= 0
            ? "Out of Stock"
            : quantity <= 5
              ? "Low Stock"
              : "In Stock";

        const matchesStock = !filters.stock || status === filters.stock;

        return (
          matchesSearch &&
          matchesCategory &&
          matchesSize &&
          matchesColor &&
          matchesStock
        );
      }),
    [dresses, filters],
  );

  // Pagination
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  const currentPage = Math.min(page, totalPages);

  const visibleDresses = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  // Select one dress
  const toggleOne = (id) => {
    const value = String(id);

    setSelectedIds((current) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value],
    );
  };

  // Select all visible dresses
  const toggleAll = () => {
    const visibleIds = visibleDresses.map((dress) => String(dress.id));

    const allChecked = visibleIds.every((id) => selectedIds.includes(id));

    setSelectedIds((current) =>
      allChecked
        ? current.filter((id) => !visibleIds.includes(id))
        : [...new Set([...current, ...visibleIds])],
    );
  };

  // Reset filters
  const resetFilters = () => {
    setFilters({
      search: "",
      category: "",
      size: "",
      color: "",
      stock: "",
      showFilters: false,
    });

    setPage(1);
  };

  // Delete one dress + notification
  const confirmDelete = () => {
    if (!deleteTarget) return;

    const deletedDress = deleteTarget;

    deleteDress(deletedDress.id);

    setSelectedIds((current) =>
      current.filter((id) => id !== String(deletedDress.id)),
    );

    addNotification({
      sourceId: `dress-deleted-${deletedDress.id}`,
      type: "inventory",
      priority: "info",
      title: "Dress Deleted",
      description: `${deletedDress.name} was removed from your dress inventory.`,
      createdAt: new Date().toISOString(),
      target: "/admin/dresses",
      icon: "trash-2",
    });

    setDeleteTarget(null);
  };

  // Delete selected dresses + one group notification
  const removeSelected = () => {
    if (!selectedIds.length) return;

    const selectedDresses = dresses.filter((dress) =>
      selectedIds.includes(String(dress.id)),
    );

    if (!selectedDresses.length) {
      setSelectedIds([]);
      return;
    }

    const confirmed = window.confirm(
      `Delete ${selectedDresses.length} selected dresses?`,
    );

    if (!confirmed) return;

    const deletedNames = selectedDresses.map((dress) => dress.name).join(", ");

    const deletedIds = selectedDresses.map((dress) => String(dress.id)).sort();

    deleteMany(deletedIds);

    addNotification({
      sourceId: `dresses-bulk-deleted-${deletedIds.join("-")}`,
      type: "inventory",
      priority: "warning",
      title: "Multiple Dresses Deleted",
      description: `${selectedDresses.length} dresses were removed: ${deletedNames}.`,
      createdAt: new Date().toISOString(),
      target: "/admin/dresses",
      icon: "trash-2",
    });

    setSelectedIds([]);
  };

  return (
    <main className="min-h-screen p-4 text-[var(--heading)] transition-colors duration-300 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-[1600px] space-y-6">
        {/* Page Header */}
        <header className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--light-beige)] text-[var(--primary)]">
              <Shirt size={38} strokeWidth={1.5} />
            </div>

            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
                SmartStock AI / Boutique
              </p>

              <h1 className="font-serif text-3xl font-semibold tracking-tight text-[var(--heading)] sm:text-4xl">
                Dress Management
              </h1>

              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Manage your dresses inventory with ease and elegance.
              </p>
            </div>
          </div>

          <Link
            to="/admin/dresses/add"
            className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-[var(--primary)] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--primary-hover)] lg:self-center"
          >
            <Plus size={19} />
            Add New Dress
          </Link>
        </header>

        {/* Summary Cards */}
        <DressSummaryCards dresses={dresses} />

        {/* Filters */}
        <DressFilters
          filters={filters}
          setFilters={(next) => {
            setFilters(next);
            setPage(1);
          }}
          onReset={resetFilters}
          resultCount={filtered.length}
        />

        {/* Selected Dresses */}
        {selectedIds.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--light-beige)] px-4 py-3 transition-colors duration-300">
            <p className="text-sm font-medium text-[var(--heading)]">
              {selectedIds.length} dress(es) selected
            </p>

            <button
              onClick={removeSelected}
              className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-700"
            >
              <Trash2 size={16} />
              Delete Selected
            </button>
          </div>
        )}

        {/* Dresses Table */}
        <DressTable
          dresses={visibleDresses}
          selectedIds={selectedIds}
          onToggle={toggleOne}
          onToggleAll={toggleAll}
          onDelete={setDeleteTarget}
        />

        {/* Pagination */}
        <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="text-sm text-[var(--text-secondary)]">
            Showing {filtered.length ? (currentPage - 1) * PAGE_SIZE + 1 : 0}–
            {Math.min(currentPage * PAGE_SIZE, filtered.length)} of{" "}
            {filtered.length} dresses
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2 text-[var(--heading)] transition-colors hover:bg-[var(--light-beige)] disabled:opacity-40"
            >
              <ChevronLeft size={18} />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map(
              (number) => (
                <button
                  key={number}
                  onClick={() => setPage(number)}
                  className={`h-9 min-w-9 rounded-lg px-3 text-sm font-semibold transition-colors ${
                    currentPage === number
                      ? "bg-[var(--primary)] text-white"
                      : "border border-[var(--border)] bg-[var(--surface)] text-[var(--heading)] hover:bg-[var(--light-beige)]"
                  }`}
                >
                  {number}
                </button>
              ),
            )}

            <button
              disabled={currentPage === totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2 text-[var(--heading)] transition-colors hover:bg-[var(--light-beige)] disabled:opacity-40"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Delete Modal */}
      <DeleteDressModal
        dress={deleteTarget}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </main>
  );
}
