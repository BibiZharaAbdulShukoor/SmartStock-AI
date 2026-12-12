import { useMemo, useState } from "react";
import { X, PackagePlus, PackageMinus, RefreshCw } from "lucide-react";

/*
|--------------------------------------------------------------------------
| STOCK UPDATE MODAL
|--------------------------------------------------------------------------
| Responsibilities:
| - Update the quantity of one selected dress.
| - Support Stock In, Stock Out, and Adjustment.
| - Preview the new quantity before saving.
| - Prevent negative stock quantities.
|--------------------------------------------------------------------------
*/

function StockUpdateModal({ dress, onClose, onSave }) {
  const currentQuantity = Math.max(
    0,
    Number(dress?.quantity ?? dress?.stock ?? 0),
  );

  const [movementType, setMovementType] = useState("STOCK_IN");
  const [quantity, setQuantity] = useState("");
  const [note, setNote] = useState("");

  // Calculate the new quantity according to the movement type.
  const newQuantity = useMemo(() => {
    const enteredQuantity = Number(quantity);

    if (quantity === "" || !Number.isInteger(enteredQuantity)) {
      return currentQuantity;
    }

    if (movementType === "STOCK_IN") {
      return currentQuantity + enteredQuantity;
    }

    if (movementType === "STOCK_OUT") {
      return currentQuantity - enteredQuantity;
    }

    return enteredQuantity;
  }, [currentQuantity, movementType, quantity]);

  const enteredQuantity = Number(quantity);

  const isValid =
    quantity !== "" &&
    Number.isInteger(enteredQuantity) &&
    enteredQuantity >= 0 &&
    (movementType !== "STOCK_OUT" ||
      enteredQuantity <= currentQuantity) &&
    newQuantity >= 0;

  // Save the new quantity and movement information.
  const handleSubmit = (event) => {
    event.preventDefault();

    if (!isValid) return;

    onSave({
      newQuantity,
      movementType,
      note: note.trim(),
    });
  };

  const movementOptions = [
    {
      value: "STOCK_IN",
      label: "Stock In",
      description: "Add items to current stock",
      icon: PackagePlus,
    },
    {
      value: "STOCK_OUT",
      label: "Stock Out",
      description: "Remove items from current stock",
      icon: PackageMinus,
    },
    {
      value: "ADJUSTMENT",
      label: "Adjustment",
      description: "Set the final stock quantity",
      icon: RefreshCw,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section className="my-auto flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
          <div>
            <h2 className="text-lg font-semibold text-[var(--heading)]">
              Update Stock
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Record a stock movement for this dress.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-[var(--text-secondary)] transition hover:bg-[var(--background)] hover:text-[var(--heading)]"
            aria-label="Close modal"
          >
            <X size={19} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="min-h-0 flex-1 space-y-5 overflow-y-auto p-5">
          {/* Selected Dress */}
          <div className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--background)] p-3">
            {dress?.image ? (
              <img
                src={dress.image}
                alt={dress.name}
                className="h-14 w-14 rounded-lg object-cover"
              />
            ) : (
              <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-[var(--surface)] text-[var(--primary)]">
                <PackagePlus size={23} />
              </div>
            )}

            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold text-[var(--heading)]">
                {dress?.name || "Selected Dress"}
              </p>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                SKU: {dress?.sku || "N/A"}
              </p>
            </div>

            <div className="text-right">
              <p className="text-xs text-[var(--text-secondary)]">
                Current Stock
              </p>
              <p className="text-xl font-bold text-[var(--heading)]">
                {currentQuantity}
              </p>
            </div>
          </div>

          {/* Movement Type */}
          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--heading)]">
              Movement Type
            </label>

            <div className="grid grid-cols-3 gap-2">
              {movementOptions.map((option) => {
                const Icon = option.icon;
                const active = movementType === option.value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setMovementType(option.value)}
                    className={`flex min-w-0 flex-col items-center gap-2 rounded-xl border p-3 text-center transition ${
                      active
                        ? "border-[#5F6F5C] bg-[#5F6F5C]/10 text-[#5F6F5C]"
                        : "border-[var(--border)] text-[var(--text-secondary)] hover:bg-[var(--background)]"
                    }`}
                  >
                    <Icon size={20} />
                    <span className="text-xs font-semibold">
                      {option.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="mt-2 text-xs text-[var(--text-secondary)]">
              {
                movementOptions.find(
                  (option) => option.value === movementType,
                )?.description
              }
            </p>
          </div>

          {/* Quantity Input */}
          <div>
            <label
              htmlFor="stock-quantity"
              className="mb-2 block text-sm font-medium text-[var(--heading)]"
            >
              {movementType === "ADJUSTMENT"
                ? "New Total Quantity"
                : "Quantity"}
            </label>

            <input
              id="stock-quantity"
              type="number"
              min="0"
              step="1"
              required
              value={quantity}
              onChange={(event) => setQuantity(event.target.value)}
              placeholder="Enter quantity"
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--heading)] outline-none transition focus:border-[#5F6F5C] focus:ring-2 focus:ring-[#5F6F5C]/10"
            />

            {movementType === "STOCK_OUT" &&
              quantity !== "" &&
              enteredQuantity > currentQuantity && (
                <p className="mt-2 text-xs text-red-500">
                  Quantity cannot exceed the current stock.
                </p>
              )}

            {quantity !== "" &&
              (!Number.isInteger(enteredQuantity) ||
                enteredQuantity < 0) && (
                <p className="mt-2 text-xs text-red-500">
                  Enter a valid non-negative whole number.
                </p>
              )}
          </div>

          {/* New Quantity Preview */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[var(--text-secondary)]">
                New Stock Quantity
              </span>

              <span
                className={`text-2xl font-bold ${
                  isValid
                    ? "text-[#5F6F5C]"
                    : "text-red-500"
                }`}
              >
                {isValid ? newQuantity : "--"}
              </span>
            </div>

            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Current quantity: {currentQuantity}
            </p>
          </div>

          {/* Note */}
          <div>
            <label
              htmlFor="stock-note"
              className="mb-2 block text-sm font-medium text-[var(--heading)]"
            >
              Note <span className="font-normal text-[var(--text-secondary)]">(Optional)</span>
            </label>

            <textarea
              id="stock-note"
              rows="3"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="Add a note about this stock movement..."
              className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--heading)] outline-none transition focus:border-[#5F6F5C] focus:ring-2 focus:ring-[#5F6F5C]/10"
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 border-t border-[var(--border)] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[var(--border)] px-5 py-2.5 text-sm font-medium text-[var(--heading)] transition hover:bg-[var(--background)]"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={!isValid || newQuantity === currentQuantity}
              className="rounded-xl bg-[#5F6F5C] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#3F5345] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Update Inventory
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default StockUpdateModal;


