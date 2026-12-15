import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  PackageSearch,
  X,
  Pencil,
  Plus,
  Download,
  AlertTriangle,
  Boxes,
} from "lucide-react";

import useInventory from "../../hooks/useInventory";
import useNotifications from "../../hooks/useNotifications";

import InventoryTable from "../../components/inventory/InventoryTable";
import BulkStockUpdateModal from "../../components/inventory/BulkStockUpdateModal";

import {
  getDressStockHistory,
  bulkUpdateDressQuantities,
} from "../../services/storage/dressStorage";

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
// FORMAT PRICE
// =====================================

const formatPrice = (amount) =>
  Number(amount || 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

// =====================================
// STOCK STATUS COLORS
// =====================================

const getStatusStyle = (status) => {
  const value = String(status).toLowerCase();

  if (value.includes("out")) {
    return "bg-red-100 text-red-700";
  }

  if (value.includes("low")) {
    return "bg-orange-100 text-orange-700";
  }

  return "bg-green-100 text-green-700";
};

// =====================================
// EXPORT CSV
// =====================================

const exportStockDetails = (dresses, getStockStatus) => {
  const headers = [
    "Dress Name",
    "SKU",
    "Category",
    "Size",
    "Color",
    "Price",
    "Quantity",
    "Stock Status",
    "Stock Value",
  ];

  const rows = dresses.map((dress) => {
    const quantity = Number(dress.quantity ?? 0);
    const price = Number(dress.price ?? 0);

    return [
      dress.name,
      dress.sku,
      dress.category,
      dress.size,
      dress.color,
      price.toFixed(2),
      quantity,
      getStockStatus(quantity),
      (price * quantity).toFixed(2),
    ];
  });

  const escapeCSV = (value) => `"${String(value ?? "").replace(/"/g, '""')}"`;

  const csvContent = [
    headers.map(escapeCSV).join(","),
    ...rows.map((row) => row.map(escapeCSV).join(",")),
  ].join("\n");

  const blob = new Blob(["\uFEFF" + csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "SmartStock-Stock-Details.csv";

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
};

// =====================================
// DRESS DETAILS MODAL
// =====================================

function DressDetailsModal({ dress, onClose, onEdit, getStockStatus }) {
  if (!dress) return null;

  const quantity = Number(dress.quantity ?? 0);
  const stockValue = Number(dress.price ?? 0) * quantity;
  const status = getStockStatus(quantity);
  const history = getDressStockHistory(dress.id);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="my-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4 sm:px-6">
          <div>
            <h2 className="text-lg font-bold text-[var(--heading)]">
              Dress Details
            </h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Complete information about this dress.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[var(--border)] p-2 text-[var(--text-secondary)] transition hover:bg-[var(--background)] hover:text-[var(--heading)]"
          >
            <X size={19} />
          </button>
        </div>

        <div className="max-h-[75vh] space-y-6 overflow-y-auto p-5 sm:p-6">
          <div className="flex flex-col gap-5 sm:flex-row">
            <div
              className={`flex h-28 w-28 shrink-0 items-center justify-center self-center rounded-xl text-3xl font-bold text-white shadow-md ${getDressColor(
                dress.name,
              )}`}
            >
              {getDressInitials(dress.name)}
            </div>

            <div className="min-w-0 flex-1 text-center sm:text-left">
              <h3 className="break-words text-xl font-bold text-[var(--heading)]">
                {dress.name}
              </h3>

              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                SKU: {dress.sku || "N/A"}
              </p>

              <span
                className={`mt-3 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(
                  status,
                )}`}
              >
                <span className="h-2 w-2 rounded-full bg-current" />
                {String(status).replaceAll("-", " ")}
              </span>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={onEdit}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)] sm:w-auto"
              >
                <Pencil size={15} />
                Edit Dress
              </button>
            </div>
          </div>

          <div className="border-t border-[var(--border)]" />

          <div>
            <h3 className="mb-4 text-sm font-bold text-[var(--heading)]">
              General Information
            </h3>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              <DetailItem label="Category" value={dress.category} />
              <DetailItem label="Size" value={dress.size} />
              <DetailItem label="Color" value={dress.color} />
              <DetailItem
                label="Price"
                value={`$${formatPrice(dress.price)}`}
              />
              <DetailItem label="Stock Quantity" value={quantity} />
              <DetailItem
                label="Stock Value"
                value={`$${formatPrice(stockValue)}`}
              />
              <DetailItem
                label="Stock Status"
                value={String(status).replaceAll("-", " ")}
              />
              <DetailItem
                label="Last Updated"
                value={
                  dress.updatedAt
                    ? new Date(dress.updatedAt).toLocaleString()
                    : "Not updated yet"
                }
              />
            </div>
          </div>

          <div className="border-t border-[var(--border)] pt-5">
            <div className="mb-4">
              <h3 className="text-sm font-bold text-[var(--heading)]">
                Stock Movement History
              </h3>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                History of stock quantity changes.
              </p>
            </div>

            {history.length === 0 ? (
              <div className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-6 text-center">
                <PackageSearch
                  size={30}
                  className="mx-auto mb-2 text-[var(--text-secondary)]"
                />
                <p className="text-sm text-[var(--text-secondary)]">
                  No stock movements have been recorded yet.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-[var(--border)]">
                <table className="w-full min-w-[550px] text-left text-sm">
                  <thead className="bg-[var(--background)] text-xs text-[var(--text-secondary)]">
                    <tr>
                      <th className="px-4 py-3">Date</th>
                      <th className="px-4 py-3">Movement</th>
                      <th className="px-4 py-3">Previous</th>
                      <th className="px-4 py-3">Changed</th>
                      <th className="px-4 py-3">New Quantity</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[var(--border)]">
                    {history.map((record) => (
                      <tr key={record.id}>
                        <td className="whitespace-nowrap px-4 py-3 text-[var(--heading)]">
                          {record.date
                            ? new Date(record.date).toLocaleDateString()
                            : "—"}
                        </td>
                        <td className="px-4 py-3 text-[var(--heading)]">
                          {record.movementType}
                        </td>
                        <td className="px-4 py-3 text-[var(--heading)]">
                          {record.previousQuantity}
                        </td>
                        <td className="px-4 py-3 font-medium text-[var(--heading)]">
                          {record.changedQuantity > 0
                            ? `+${record.changedQuantity}`
                            : record.changedQuantity}
                        </td>
                        <td className="px-4 py-3 font-semibold text-[var(--heading)]">
                          {record.newQuantity}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-end border-t border-[var(--border)] px-5 py-4 sm:px-6">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[var(--border)] bg-[var(--background)] px-5 py-2.5 text-sm font-medium text-[var(--heading)] transition hover:bg-[var(--border)]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

// =====================================
// DETAIL ITEM
// =====================================

function DetailItem({ label, value }) {
  return (
    <div className="min-w-0 rounded-xl border border-[var(--border)] bg-[var(--background)] p-3">
      <p className="text-xs text-[var(--text-secondary)]">{label}</p>
      <p className="mt-1 break-words text-sm font-semibold capitalize text-[var(--heading)]">
        {value || "N/A"}
      </p>
    </div>
  );
}

// =====================================
// MAIN COMPONENT
// =====================================

export default function StockDetailsPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const { addNotification } = useNotifications();

  const [selectedDress, setSelectedDress] = useState(null);
  const [selectedDressIds, setSelectedDressIds] = useState([]);
  const [showBulkUpdate, setShowBulkUpdate] = useState(false);
  const [showLowOnly, setShowLowOnly] = useState(false);

  const {
    dresses,
    categories,
    searchTerm,
    setSearchTerm,
    filters,
    setFilters,
    sortBy,
    setSortBy,
    filteredDresses,
    getStockStatus,
    refreshInventory,
    resetFilters,
  } = useInventory();

  // =====================================
  // SELECTED DRESSES
  // =====================================

  const selectedDresses = useMemo(
    () =>
      dresses.filter((dress) => selectedDressIds.includes(String(dress.id))),
    [dresses, selectedDressIds],
  );

  // =====================================
  // LOW STOCK FILTER
  // =====================================

  const tableDresses = useMemo(() => {
    if (!showLowOnly) return filteredDresses;

    return filteredDresses.filter((dress) => Number(dress.quantity ?? 0) <= 5);
  }, [filteredDresses, showLowOnly]);

  const dress = dresses.find((item) => String(item.id) === String(id));

  // =====================================
  // BULK STOCK UPDATE
  // =====================================

  const handleBulkStockUpdate = (updates, note) => {
    try {
      const result = bulkUpdateDressQuantities(updates, note);

      if (result.updatedCount > 0) {
        addNotification({
          sourceId: `bulk-stock-updated-${Date.now()}`,
          type: "inventory",
          priority: "info",
          title: "Bulk Inventory Update",
          description:
            `${result.updatedCount} dresses have had their stock quantities updated.` +
            (note ? ` Note: ${note}` : ""),
          createdAt: new Date().toISOString(),
          target: "/admin/inventory",
          icon: "package",
        });
      }

      refreshInventory();
      setSelectedDressIds([]);
      setShowBulkUpdate(false);

      window.alert(`${result.updatedCount} dress(es) updated successfully.`);
    } catch (error) {
      console.error("Bulk stock update failed:", error);
      window.alert(error.message || "Unable to update selected dresses.");
    }
  };

  // =====================================
  // SINGLE DRESS ROUTE
  // =====================================

  if (id) {
    if (!dress) {
      return (
        <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
          <PackageSearch
            size={44}
            className="mb-4 text-[var(--text-secondary)]"
          />
          <h2 className="text-lg font-semibold text-[var(--heading)]">
            Dress Not Found
          </h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            The requested dress could not be found.
          </p>
          <button
            type="button"
            onClick={() => navigate("/admin/inventory/stock-details")}
            className="mt-5 rounded-xl bg-[var(--primary)] px-5 py-2.5 text-sm font-medium text-white"
          >
            Back to Stock Details
          </button>
        </div>
      );
    }

    const quantity = Number(dress.quantity ?? 0);
    const history = getDressStockHistory(dress.id);
    const status = getStockStatus(quantity);

    return (
      <div className="w-full space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[var(--heading)]">
              Stock Details
            </h1>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Dress information and stock movement history.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/admin/inventory/stock-details")}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--heading)]"
          >
            <ArrowLeft size={17} />
            Back
          </button>
        </div>

        <section className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-[160px_minmax(0,1fr)]">
            <div className="flex items-start justify-center">
              <div
                className={`flex h-24 w-24 items-center justify-center rounded-xl text-2xl font-bold text-white shadow-md ${getDressColor(
                  dress.name,
                )}`}
              >
                {getDressInitials(dress.name)}
              </div>
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="break-words text-xl font-bold text-[var(--heading)]">
                    {dress.name}
                  </h2>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    SKU: {dress.sku || "N/A"}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => navigate(`/admin/dresses/${dress.id}/edit`)}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--heading)]"
                >
                  Edit Dress
                </button>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-3 xl:grid-cols-4">
                <DetailItem label="Category" value={dress.category} />
                <DetailItem label="Size" value={dress.size} />
                <DetailItem label="Color" value={dress.color} />
                <DetailItem label="Stock Quantity" value={quantity} />
                <DetailItem
                  label="Stock Status"
                  value={String(status).replaceAll("-", " ")}
                />
                <DetailItem
                  label="Stock Value"
                  value={`$${formatPrice(Number(dress.price || 0) * quantity)}`}
                />
                <DetailItem
                  label="Last Updated"
                  value={
                    dress.updatedAt
                      ? new Date(dress.updatedAt).toLocaleString()
                      : "Not updated yet"
                  }
                />
              </div>
            </div>
          </div>
        </section>

        <section className="w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
          <div className="border-b border-[var(--border)] p-5">
            <h2 className="text-base font-semibold text-[var(--heading)]">
              Stock Movement History
            </h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              History of all stock quantity changes for this dress.
            </p>
          </div>

          {history.length === 0 ? (
            <div className="p-8 text-center">
              <PackageSearch
                size={34}
                className="mx-auto mb-3 text-[var(--text-secondary)]"
              />
              <p className="text-sm text-[var(--text-secondary)]">
                No stock movements have been recorded for this dress yet.
              </p>
            </div>
          ) : (
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[650px] text-left text-sm">
                <thead className="bg-[var(--background)] text-xs text-[var(--text-secondary)]">
                  <tr>
                    <th className="px-4 py-4">Date</th>
                    <th className="px-4 py-4">Movement</th>
                    <th className="px-4 py-4">Previous</th>
                    <th className="px-4 py-4">Changed</th>
                    <th className="px-4 py-4">New Quantity</th>
                    <th className="px-4 py-4">Note</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[var(--border)]">
                  {history.map((record) => (
                    <tr
                      key={record.id}
                      className="transition hover:bg-[var(--background)]"
                    >
                      <td className="whitespace-nowrap px-4 py-4 text-[var(--heading)]">
                        {record.date
                          ? new Date(record.date).toLocaleDateString()
                          : "—"}
                      </td>
                      <td className="px-4 py-4 text-[var(--heading)]">
                        {record.movementType}
                      </td>
                      <td className="px-4 py-4 text-[var(--heading)]">
                        {record.previousQuantity}
                      </td>
                      <td className="px-4 py-4 text-[var(--heading)]">
                        {record.changedQuantity > 0
                          ? `+${record.changedQuantity}`
                          : record.changedQuantity}
                      </td>
                      <td className="px-4 py-4 font-semibold text-[var(--heading)]">
                        {record.newQuantity}
                      </td>
                      <td className="max-w-40 truncate px-4 py-4 text-[var(--text-secondary)]">
                        {record.note || "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    );
  }

  // =====================================
  // STOCK DETAILS TABLE
  // =====================================

  return (
    <div className="w-full space-y-5">
      {/* PAGE HEADER */}

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[var(--heading)]">
            Stock Details
          </h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Manage and monitor your dress inventory.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/admin/inventory")}
          className="inline-flex items-center gap-2 self-start rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--heading)] transition hover:bg-[var(--background)] sm:self-auto"
        >
          <ArrowLeft size={17} />
          Back to Inventory
        </button>
      </div>

      {/* QUICK ACTIONS */}

      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="mb-4">
          <h2 className="text-base font-semibold text-[var(--heading)]">
            Quick Actions
          </h2>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Manage your inventory with these shortcuts.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <button
            type="button"
            onClick={() => navigate("/admin/dresses/add")}
            className="flex items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
          >
            <Plus size={18} />
            Add New Dress
          </button>

          <button
            type="button"
            onClick={() => setShowBulkUpdate(true)}
            disabled={selectedDresses.length === 0}
            className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] px-4 py-3 text-sm font-semibold text-[var(--heading)] transition hover:bg-[var(--background)] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Boxes size={18} />
            Bulk Update Stock
            {selectedDresses.length > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--primary)] px-1 text-[10px] font-bold text-white">
                {selectedDresses.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => exportStockDetails(filteredDresses, getStockStatus)}
            className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] px-4 py-3 text-sm font-semibold text-[var(--heading)] transition hover:bg-[var(--background)]"
          >
            <Download size={18} />
            Export Inventory
          </button>

          <button
            type="button"
            onClick={() => {
              setShowLowOnly(true);
              setSearchTerm("");

              setFilters({
                category: "all",
                status: "all",
                minQuantity: "",
                maxQuantity: "",
              });

              document.getElementById("stock-details-table")?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            }}
            className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] px-4 py-3 text-sm font-semibold text-[var(--heading)] transition hover:bg-[var(--background)]"
          >
            <AlertTriangle size={18} />
            View Low Stock
          </button>
        </div>
      </section>

      {/* LOW STOCK FILTER NOTICE */}

      {showLowOnly && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--champagne)] bg-[var(--light-beige)] px-4 py-3">
          <p className="text-sm font-medium text-[var(--heading)]">
            Showing low-stock and out-of-stock dresses.
          </p>

          <button
            type="button"
            onClick={() => setShowLowOnly(false)}
            className="text-sm font-semibold text-[var(--primary)] hover:underline"
          >
            Clear Filter
          </button>
        </div>
      )}

      {/* STOCK TABLE */}

      <div
        id="stock-details-table"
        className="w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
      >
        <InventoryTable
          dresses={tableDresses}
          categories={categories}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          filters={filters}
          setFilters={setFilters}
          sortBy={sortBy}
          setSortBy={setSortBy}
          onView={(selectedDress) => setSelectedDress(selectedDress)}
          onUpdate={(selectedDress) =>
            navigate(`/admin/dresses/${selectedDress.id}/edit`)
          }
          onSelectionChange={setSelectedDressIds}
          selectedIds={selectedDressIds}
        />
      </div>

      {/* DRESS DETAILS MODAL */}

      {selectedDress && (
        <DressDetailsModal
          dress={selectedDress}
          onClose={() => setSelectedDress(null)}
          onEdit={() => navigate(`/admin/dresses/${selectedDress.id}/edit`)}
          getStockStatus={getStockStatus}
        />
      )}

      {/* BULK STOCK UPDATE MODAL */}

      {showBulkUpdate && selectedDresses.length > 0 && (
        <BulkStockUpdateModal
          dresses={selectedDresses}
          onClose={() => setShowBulkUpdate(false)}
          onSave={handleBulkStockUpdate}
        />
      )}
    </div>
  );
}
