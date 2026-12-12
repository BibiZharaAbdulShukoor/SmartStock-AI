import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Boxes,
  Plus,
  Download,
  Bell,
  Package,
  AlertTriangle,
  Eye,
  X,
} from "lucide-react";

import useInventory from "../../hooks/useInventory";

import InventoryStats from "../../components/inventory/InventoryStats";
import StockOverviewChart from "../../components/inventory/StockOverviewChart";
import StockByCategory from "../../components/inventory/StockByCategory";
import StockAlerts from "../../components/inventory/StockAlerts";
import InventoryTable from "../../components/inventory/InventoryTable";
import StockUpdateModal from "../../components/inventory/StockUpdateModal";
import BulkStockUpdateModal from "../../components/inventory/BulkStockUpdateModal";

import {
  updateDressQuantity,
  bulkUpdateDressQuantities,
  getDressStockHistory,
} from "../../services/storage/dressStorage";

/*
|--------------------------------------------------------------------------
| CSV DOWNLOAD HELPER
|--------------------------------------------------------------------------
| Converts data into a CSV file and downloads it in the browser.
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



function InventoryPage() {
  const navigate = useNavigate();

  const {
    dresses,
    stockHistory,
    summary,
    categories,
    searchTerm,
    setSearchTerm,
    filters,
    setFilters,
    sortBy,
    setSortBy,
    filteredDresses,
    stockAlerts,
    getStockStatus,
    refreshInventory,
    resetFilters,
  } = useInventory();

  const [selectedDress, setSelectedDress] = useState(null);
  const [viewDress, setViewDress] = useState(null);
  const [showLowOnly, setShowLowOnly] = useState(false);
  const [selectedDressIds, setSelectedDressIds] = useState([]);
  const [showBulkUpdate, setShowBulkUpdate] = useState(false);

  // Get the full information of all selected dresses.
  const selectedDresses = useMemo(
    () =>
      dresses.filter((dress) =>
        selectedDressIds.includes(String(dress.id))
      ),
    [dresses, selectedDressIds]
  );

  // Show low-stock and out-of-stock dresses together.
  const tableDresses = useMemo(() => {
    if (!showLowOnly) return filteredDresses;

    return filteredDresses.filter(
      (dress) => Number(dress.quantity ?? 0) <= 5,
    );
  }, [filteredDresses, showLowOnly]);

  /*
  |--------------------------------------------------------------------------
  | EXPORT INVENTORY
  |--------------------------------------------------------------------------
  | Exports every dress with its current quantity and stock value.
  |--------------------------------------------------------------------------
  */

  const handleExportInventory = () => {
    const rows = dresses.map((dress) => {
      const quantity = Math.max(0, Number(dress.quantity ?? 0));
      const price = Math.max(0, Number(dress.price ?? 0));

      return [
        dress.name,
        dress.sku,
        dress.category,
        price.toFixed(2),
        quantity,
        getStockStatus(quantity),
        (price * quantity).toFixed(2),
      ];
    });

    downloadCSV(
      "SmartStock-Inventory.csv",
      [
        "Dress Name",
        "SKU",
        "Category",
        "Price",
        "Quantity",
        "Stock Status",
        "Stock Value",
      ],
      rows,
    );
  };

  /*
  |--------------------------------------------------------------------------
  | EXPORT INVENTORY SUMMARY REPORT
  |--------------------------------------------------------------------------
  | This report is different from the full inventory CSV.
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

    downloadCSV(
      "SmartStock-Inventory-Report.csv",
      ["Metric", "Value"],
      rows,
    );
  };

  /*
  |--------------------------------------------------------------------------
  | SAVE STOCK UPDATE
  |--------------------------------------------------------------------------
  | updateDressQuantity updates the shared dress record and creates
  | a stock movement history record in LocalStorage.
  |--------------------------------------------------------------------------
  */

  const handleStockUpdate = ({ newQuantity, movementType, note }) => {
    try {
      const result = updateDressQuantity(
        selectedDress.id,
        newQuantity,
        movementType,
        note,
      );

      if (result.changed) {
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

  // Save quantity changes for all selected dresses.
  const handleBulkStockUpdate = (updates, note) => {
    try {
      const result = bulkUpdateDressQuantities(updates, note);

      refreshInventory();
      setSelectedDressIds([]);
      setShowBulkUpdate(false);

      window.alert(`${result.updatedCount} dress(es) updated successfully.`);
    } catch (error) {
      console.error("Bulk stock update failed:", error);
      window.alert(error.message || "Unable to update selected dresses.");
    }
  };
  // Navigate to the existing Add Dress page.
  const handleAddDress = () => {
    navigate("/admin/dresses/add");
  };

  // Scroll to the stock alerts section.
  const handleShowAlerts = () => {
    document.getElementById("inventory-stock-alerts")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // Reset filters and show low-stock and out-of-stock items.
  const handleViewLowStock = () => {
    setShowLowOnly(true);
    setSearchTerm("");
    setFilters({
      category: "all",
      status: "all",
      minQuantity: "",
      maxQuantity: "",
    });

    document.getElementById("inventory-table")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleResetInventoryView = () => {
    setShowLowOnly(false);
    resetFilters();
  };

  const viewHistory = viewDress
    ? getDressStockHistory(viewDress.id)
    : [];

  const viewQuantity = Number(viewDress?.quantity ?? 0);
  const viewValue =
    Number(viewDress?.price ?? 0) * Math.max(0, viewQuantity);

  return (
    <div className="w-full space-y-6">

      {/* PAGE HEADER */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E9EDE5]">
              <Boxes
                size={26}
                strokeWidth={1.8}
                className="text-[#5F6F5C]"
              />
            </div>

            <h1 className="text-2xl font-bold text-[var(--heading)] sm:text-3xl">
              Inventory Management
            </h1>
          </div>

          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Monitor stock levels, value, category distribution, and recent inventory movements.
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
              category:
                previous.category === category ? "all" : category,
            }))
          }
        />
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
            onClick={handleAddDress}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#5F6F5C] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#3F5345]"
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
          </button>

          <button
            type="button"
            onClick={handleExportInventory}
            className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] px-4 py-3 text-sm font-semibold text-[var(--heading)] transition hover:bg-[var(--background)]"
          >
            <Download size={18} />
            Export Inventory
          </button>

          <button
            type="button"
            onClick={handleViewLowStock}
            className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] px-4 py-3 text-sm font-semibold text-[var(--heading)] transition hover:bg-[var(--background)]"
          >
            <AlertTriangle size={18} />
            View Low Stock
          </button>
        </div>
      </section>

      {/* LOW STOCK FILTER NOTICE */}
      {showLowOnly && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#A5B69D] bg-[#A5B69D]/10 px-4 py-3">
          <p className="text-sm font-medium text-[var(--heading)]">
            Showing low-stock and out-of-stock dresses.
          </p>

          <button
            type="button"
            onClick={handleResetInventoryView}
            className="text-sm font-semibold text-[#5F6F5C] hover:underline"
          >
            Clear Filter
          </button>
        </div>
      )}

      {/* INVENTORY TABLE */}
      <div id="inventory-table">
        <InventoryTable
          dresses={tableDresses}
          categories={categories}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          filters={filters}
          setFilters={setFilters}
          sortBy={sortBy}
          setSortBy={setSortBy}
          onView={setViewDress}
          onUpdate={setSelectedDress}
          onSelectionChange={setSelectedDressIds}
          selectedIds={selectedDressIds}
        />
      </div>

      {/* STOCK ALERTS */}
      <div id="inventory-stock-alerts">
        <StockAlerts
          stockAlerts={stockAlerts}
          onAlertClick={(dress) => {
            setSearchTerm(dress.name || "");
            setFilters((previous) => ({
              ...previous,
              category: "all",
              status: "all",
              minQuantity: "",
              maxQuantity: "",
            }));
            document.getElementById("inventory-table")?.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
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

      {/* BULK STOCK UPDATE MODAL */}
      {showBulkUpdate && selectedDresses.length > 0 && (
        <BulkStockUpdateModal
          dresses={selectedDresses}
          onClose={() => setShowBulkUpdate(false)}
          onSave={handleBulkStockUpdate}
        />
      )}

      {/* INVENTORY DETAILS MODAL */}
      {viewDress && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
          <section className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl">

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

                  <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-xs text-[var(--text-secondary)]">Category</p>
                      <p className="mt-1 font-medium text-[var(--heading)]">
                        {viewDress.category || "N/A"}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-[var(--text-secondary)]">Size</p>
                      <p className="mt-1 font-medium text-[var(--heading)]">
                        {viewDress.size || "N/A"}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-[var(--text-secondary)]">Color</p>
                      <p className="mt-1 font-medium text-[var(--heading)]">
                        {viewDress.color || "N/A"}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-[var(--text-secondary)]">Stock Quantity</p>
                      <p className="mt-1 font-semibold text-[var(--heading)]">
                        {viewQuantity}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-[var(--text-secondary)]">Stock Status</p>
                      <p className="mt-1 font-medium capitalize text-[var(--heading)]">
                        {getStockStatus(viewQuantity).replaceAll("-", " ")}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-[var(--text-secondary)]">Stock Value</p>
                      <p className="mt-1 font-semibold text-[#5F6F5C]">
                        ${viewValue.toLocaleString(undefined, {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </p>
                    </div>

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
                              {new Date(record.date).toLocaleDateString()}
                            </td>
                            <td className="px-3 py-3">
                              {record.dressId}
                            </td>
                            <td className="px-3 py-3">
                              {record.movementType}
                            </td>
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
















