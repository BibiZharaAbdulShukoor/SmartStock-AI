import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Boxes, Download, Bell, Package, X } from "lucide-react";

import useInventory from "../../hooks/useInventory";
import useNotifications from "../../hooks/useNotifications";

import InventoryStats from "../../components/inventory/InventoryStats";
import StockOverviewChart from "../../components/inventory/StockOverviewChart";
import StockByCategory from "../../components/inventory/StockByCategory";
import StockAlerts from "../../components/inventory/StockAlerts";
import StockUpdateModal from "../../components/inventory/StockUpdateModal";

import {
  updateDressQuantity,
  getDressStockHistory,
} from "../../services/storage/dressStorage";

/*
|--------------------------------------------------------------------------
| CSV DOWNLOAD HELPER
|--------------------------------------------------------------------------
*/

function downloadCSV(filename, headers, rows) {
  const escapeCSV = (value) => {
    const text = String(value ?? "");
    return `"${text.replace(/"/g, '""')}"`;
  };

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
  link.download = filename;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}

/*
|--------------------------------------------------------------------------
| STOCK STATUS HELPERS
|--------------------------------------------------------------------------
*/

function getStockLabel(quantity) {
  const qty = Number(quantity ?? 0);

  if (qty <= 0) return "Out of Stock";
  if (qty <= 5) return "Low Stock";

  return "In Stock";
}

function getStockPriority(quantity) {
  const qty = Number(quantity ?? 0);

  if (qty <= 0) return "high";
  if (qty <= 5) return "warning";

  return "info";
}

/*
|--------------------------------------------------------------------------
| DRESS OPTIONS HELPER
|--------------------------------------------------------------------------
*/

function getDressOptions(dress, type) {
  if (!dress) return [];

  const isSize = type === "size";

  const pluralOptions = isSize
    ? (dress.sizes ?? dress.sizeOptions ?? dress.availableSizes)
    : (dress.colors ?? dress.colorOptions ?? dress.availableColors);

  const singularOption = isSize ? dress.size : dress.color;

  const options = Array.isArray(pluralOptions)
    ? pluralOptions
    : pluralOptions
      ? [pluralOptions]
      : singularOption
        ? [singularOption]
        : [];

  return [
    ...new Set(
      options
        .map((option) => {
          if (typeof option === "object" && option !== null) {
            return (
              option.name ||
              option.label ||
              option.value ||
              option.size ||
              option.color ||
              option.title ||
              ""
            );
          }

          return String(option ?? "");
        })
        .map((option) => String(option).trim())
        .filter(Boolean),
    ),
  ];
}

/*
|--------------------------------------------------------------------------
| OPTIONS DISPLAY
|--------------------------------------------------------------------------
*/

function OptionsDisplay({ label, values }) {
  return (
    <div className="min-w-0">
      <p className="text-xs text-[var(--text-secondary)]">{label}</p>

      {values.length > 0 ? (
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {values.map((value, index) => (
            <span
              key={`${value}-${index}`}
              className="rounded-md bg-[#E9EDE5] px-2 py-1 text-xs font-medium text-[#5F6F5C]"
            >
              {value}
            </span>
          ))}
        </div>
      ) : (
        <p className="mt-1 font-medium text-[var(--heading)]">N/A</p>
      )}
    </div>
  );
}

/*
|--------------------------------------------------------------------------
| INVENTORY PAGE
|--------------------------------------------------------------------------
*/

function InventoryPage() {
  const navigate = useNavigate();

  const { addNotification } = useNotifications();

  const {
    dresses,
    stockHistory,
    summary,
    filters,
    setFilters,
    stockAlerts,
    getStockStatus,
    refreshInventory,
  } = useInventory();

  const [selectedDress, setSelectedDress] = useState(null);
  const [viewDress, setViewDress] = useState(null);

  /*
  |--------------------------------------------------------------------------
  | EXPORT INVENTORY REPORT
  |--------------------------------------------------------------------------
  */

  const handleExportReport = () => {
    const rows = [
      ["Total Stock Value", Number(summary.totalStockValue || 0).toFixed(2)],
      ["Total Items", summary.totalItems || 0],
      ["Low Stock Items", summary.lowStockItems || 0],
      ["Out of Stock", summary.outOfStock || 0],
      ["Total Dress Models", summary.totalDressModels || 0],
      ["Report Date", new Date().toLocaleString()],
    ];

    downloadCSV("SmartStock-Inventory-Report.csv", ["Metric", "Value"], rows);
  };

  /*
  |--------------------------------------------------------------------------
  | SINGLE STOCK UPDATE
  |--------------------------------------------------------------------------
  */

  const handleStockUpdate = ({ newQuantity, movementType, note }) => {
    try {
      if (!selectedDress) return;

      const previousQuantity = Number(selectedDress.quantity ?? 0);
      const updatedQuantity = Number(newQuantity);

      if (!Number.isFinite(updatedQuantity) || updatedQuantity < 0) {
        window.alert("Please enter a valid stock quantity.");
        return;
      }

      const result = updateDressQuantity(
        selectedDress.id,
        updatedQuantity,
        movementType,
        note,
      );

      if (result.changed) {
        const stockStatus = getStockLabel(updatedQuantity);
        const priority = getStockPriority(updatedQuantity);

        addNotification({
          sourceId: `stock-updated-${selectedDress.id}-${Date.now()}`,
          type: "inventory",
          priority,
          title:
            updatedQuantity <= 0
              ? "Dress Out of Stock"
              : updatedQuantity <= 5
                ? "Low Stock Alert"
                : "Inventory Updated",
          description:
            `${selectedDress.name}: stock changed from ${previousQuantity} to ${updatedQuantity}. ` +
            `Current status: ${stockStatus}.` +
            (movementType ? ` Movement: ${movementType}.` : "") +
            (note ? ` Note: ${note}` : ""),
          createdAt: new Date().toISOString(),
          target: "/admin/inventory",
          icon: "package",
        });

        refreshInventory();

        window.alert("Inventory updated successfully!");
      } else {
        window.alert("No changes were made to the inventory.");
      }

      setSelectedDress(null);
    } catch (error) {
      console.error("Stock update failed:", error);

      window.alert(error.message || "Unable to update inventory.");
    }
  };

  /*
  |--------------------------------------------------------------------------
  | SCROLL TO STOCK ALERTS
  |--------------------------------------------------------------------------
  */

  const handleShowAlerts = () => {
    document.getElementById("inventory-stock-alerts")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  /*
  |--------------------------------------------------------------------------
  | INVENTORY DETAILS
  |--------------------------------------------------------------------------
  */

  const viewHistory = viewDress ? getDressStockHistory(viewDress.id) : [];

  const viewQuantity = Number(viewDress?.quantity ?? 0);

  const viewValue = Number(viewDress?.price ?? 0) * Math.max(0, viewQuantity);

  const viewSizes = getDressOptions(viewDress, "size");
  const viewColors = getDressOptions(viewDress, "color");

  /*
  |--------------------------------------------------------------------------
  | RENDER
  |--------------------------------------------------------------------------
  */

  return (
    <div className="w-full space-y-6">
      {/* PAGE HEADER */}

      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E9EDE5]">
              <Boxes size={26} strokeWidth={1.8} className="text-[#5F6F5C]" />
            </div>

            <h1 className="text-2xl font-bold text-[var(--heading)] sm:text-3xl">
              Inventory Management
            </h1>
          </div>

          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Monitor stock levels, value, category distribution, and recent
            inventory movements.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExportReport}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--heading)] transition hover:bg-[var(--background)]"
          >
            <Download size={17} />
            Export Report
          </button>

          <button
            type="button"
            onClick={handleShowAlerts}
            className="relative inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--heading)] transition hover:bg-[var(--background)]"
          >
            <Bell size={17} />
            Stock Alerts
            {stockAlerts.length > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#5F6F5C] px-1 text-[10px] font-bold text-white">
                {stockAlerts.length}
              </span>
            )}
          </button>
        </div>
      </section>

      {/* INVENTORY STATISTICS */}

      <InventoryStats summary={summary} />

      {/* CHARTS */}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <StockOverviewChart stockHistory={stockHistory} />

        <StockByCategory
          dresses={dresses}
          selectedCategory={filters.category}
          onSelectCategory={(category) =>
            setFilters((previous) => ({
              ...previous,
              category: previous.category === category ? "all" : category,
            }))
          }
        />
      </div>

      {/* STOCK ALERTS */}

      <div id="inventory-stock-alerts">
        <StockAlerts
          stockAlerts={stockAlerts}
          onAlertClick={() => {
            navigate("/admin/inventory/stock-details");
          }}
        />
      </div>

      {/* STOCK UPDATE MODAL */}

      {selectedDress && (
        <StockUpdateModal
          dress={selectedDress}
          onClose={() => setSelectedDress(null)}
          onSave={handleStockUpdate}
        />
      )}

      {/* INVENTORY DETAILS MODAL */}

      {viewDress && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
          <section className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl">
            {/* MODAL HEADER */}

            <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
              <div>
                <h2 className="text-lg font-semibold text-[var(--heading)]">
                  Inventory Details
                </h2>

                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Dress information and stock movement history.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setViewDress(null)}
                className="rounded-lg p-2 text-[var(--text-secondary)] hover:bg-[var(--background)]"
                aria-label="Close details"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-5 p-5">
              {/* DRESS INFORMATION */}

              <div className="flex flex-col gap-4 sm:flex-row">
                {viewDress.image ? (
                  <img
                    src={viewDress.image}
                    alt={viewDress.name}
                    className="h-44 w-full rounded-xl object-cover sm:w-36"
                  />
                ) : (
                  <div className="flex h-44 w-full items-center justify-center rounded-xl bg-[var(--background)] text-[var(--primary)] sm:w-36">
                    <Package size={35} />
                  </div>
                )}

                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-[var(--heading)]">
                    {viewDress.name}
                  </h3>

                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    SKU: {viewDress.sku || "N/A"}
                  </p>

                  <div className="mt-4 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                    {/* CATEGORY */}

                    <div>
                      <p className="text-xs text-[var(--text-secondary)]">
                        Category
                      </p>

                      <p className="mt-1 font-medium text-[var(--heading)]">
                        {viewDress.category || "N/A"}
                      </p>
                    </div>

                    {/* ALL SIZES */}

                    <OptionsDisplay label="Sizes" values={viewSizes} />

                    {/* ALL COLORS */}

                    <OptionsDisplay label="Colors" values={viewColors} />

                    {/* STOCK QUANTITY */}

                    <div>
                      <p className="text-xs text-[var(--text-secondary)]">
                        Stock Quantity
                      </p>

                      <p className="mt-1 font-semibold text-[var(--heading)]">
                        {viewQuantity}
                      </p>
                    </div>

                    {/* STOCK STATUS */}

                    <div>
                      <p className="text-xs text-[var(--text-secondary)]">
                        Stock Status
                      </p>

                      <p className="mt-1 font-medium capitalize text-[var(--heading)]">
                        {getStockStatus(viewQuantity).replaceAll("-", " ")}
                      </p>
                    </div>

                    {/* STOCK VALUE */}

                    <div>
                      <p className="text-xs text-[var(--text-secondary)]">
                        Stock Value
                      </p>

                      <p className="mt-1 font-semibold text-[#5F6F5C]">
                        $
                        {viewValue.toLocaleString(undefined, {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </p>
                    </div>

                    {/* LAST UPDATED */}

                    <div>
                      <p className="text-xs text-[var(--text-secondary)]">
                        Last Updated
                      </p>

                      <p className="mt-1 font-medium text-[var(--heading)]">
                        {viewDress.updatedAt
                          ? new Date(viewDress.updatedAt).toLocaleString()
                          : "Not updated yet"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* STOCK MOVEMENT HISTORY */}

              <div className="border-t border-[var(--border)] pt-4">
                <h3 className="mb-3 font-semibold text-[var(--heading)]">
                  Stock Movement History
                </h3>

                {viewHistory.length === 0 ? (
                  <p className="rounded-xl bg-[var(--background)] p-4 text-sm text-[var(--text-secondary)]">
                    No stock movements have been recorded for this dress yet.
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[560px] text-left text-xs">
                      <thead>
                        <tr className="border-b border-[var(--border)] text-[var(--text-secondary)]">
                          <th className="px-3 py-3">Date</th>
                          <th className="px-3 py-3">Dress ID</th>
                          <th className="px-3 py-3">Movement</th>
                          <th className="px-3 py-3">Previous</th>
                          <th className="px-3 py-3">Changed</th>
                          <th className="px-3 py-3">New Qty</th>
                          <th className="px-3 py-3">Note</th>
                        </tr>
                      </thead>

                      <tbody>
                        {viewHistory.map((record) => (
                          <tr
                            key={record.id}
                            className="border-b border-[var(--border)] text-[var(--heading)]"
                          >
                            <td className="px-3 py-3">
                              {record.date
                                ? new Date(record.date).toLocaleDateString()
                                : "—"}
                            </td>

                            <td className="px-3 py-3">{record.dressId}</td>

                            <td className="px-3 py-3">{record.movementType}</td>

                            <td className="px-3 py-3">
                              {record.previousQuantity}
                            </td>

                            <td className="px-3 py-3">
                              {record.changedQuantity > 0
                                ? `+${record.changedQuantity}`
                                : record.changedQuantity}
                            </td>

                            <td className="px-3 py-3 font-semibold">
                              {record.newQuantity}
                            </td>

                            <td className="max-w-32 truncate px-3 py-3">
                              {record.note || "-"}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* CLOSE BUTTON */}

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setViewDress(null)}
                  className="rounded-xl border border-[var(--border)] px-5 py-2.5 text-sm font-medium text-[var(--heading)] hover:bg-[var(--background)]"
                >
                  Close
                </button>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

export default InventoryPage;
