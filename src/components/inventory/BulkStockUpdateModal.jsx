import { useState } from "react";
import { X, PackageCheck, Save } from "lucide-react";

function BulkStockUpdateModal({ dresses = [], onClose, onSave }) {
  const [quantities, setQuantities] = useState(() =>
    Object.fromEntries(
      dresses.map((dress) => [
        String(dress.id),
        String(dress.quantity ?? 0),
      ]),
    ),
  );

  const [note, setNote] = useState("");

  const handleQuantityChange = (id, value) => {
    setQuantities((current) => ({
      ...current,
      [String(id)]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const updates = dresses.map((dress) => ({
      dressId: dress.id,
      newQuantity: Number(quantities[String(dress.id)]),
    }));

    const invalid = updates.some(
      (item) =>
        quantities[String(item.dressId)].trim() === "" ||
        !Number.isInteger(item.newQuantity) ||
        item.newQuantity < 0,
    );

    if (invalid) {
      window.alert("Please enter a valid non-negative whole number for every dress.");
      return;
    }

    onSave(updates, note);
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 p-4">
      <section className="max-h-[90vh] w-full max-w-2xl overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl">

        <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
          <div>
            <div className="flex items-center gap-2">
              <PackageCheck size={21} className="text-[#5F6F5C]" />
              <h2 className="text-lg font-semibold text-[var(--heading)]">
                Bulk Update Stock
              </h2>
            </div>

            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Update the quantities of {dresses.length} selected dresses.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-[var(--text-secondary)] hover:bg-[var(--background)]"
            aria-label="Close bulk update"
          >
            <X size={19} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="max-h-[55vh] space-y-3 overflow-y-auto p-5">
            {dresses.map((dress) => (
              <div
                key={dress.id}
                className="flex flex-col gap-3 rounded-xl border border-[var(--border)] p-3 sm:flex-row sm:items-center"
              >
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  {dress.image ? (
                    <img
                      src={dress.image}
                      alt={dress.name}
                      className="h-12 w-12 rounded-lg object-cover"
                    />
                  ) : (
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--background)]">
                      <PackageCheck size={20} className="text-[#5F6F5C]" />
                    </div>
                  )}

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[var(--heading)]">
                      {dress.name}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)]">
                      SKU: {dress.sku || "N/A"} · Current: {dress.quantity ?? 0}
                    </p>
                  </div>
                </div>

                <div className="sm:w-36">
                  <label
                    htmlFor={`bulk-quantity-${dress.id}`}
                    className="mb-1 block text-xs text-[var(--text-secondary)]"
                  >
                    New Quantity
                  </label>

                  <input
                    id={`bulk-quantity-${dress.id}`}
                    type="number"
                    min="0"
                    step="1"
                    required
                    value={quantities[String(dress.id)] ?? ""}
                    onChange={(event) =>
                      handleQuantityChange(dress.id, event.target.value)
                    }
                    className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm text-[var(--heading)] outline-none focus:border-[#5F6F5C]"
                  />
                </div>
              </div>
            ))}

            <div>
              <label
                htmlFor="bulk-stock-note"
                className="mb-1 block text-sm font-medium text-[var(--heading)]"
              >
                Note (Optional)
              </label>

              <textarea
                id="bulk-stock-note"
                rows="2"
                value={note}
                onChange={(event) => setNote(event.target.value)}
                placeholder="Reason for this bulk stock adjustment..."
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm text-[var(--heading)] outline-none focus:border-[#5F6F5C]"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t border-[var(--border)] px-5 py-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-medium text-[var(--heading)] hover:bg-[var(--background)]"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#5F6F5C] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#3F5345]"
            >
              <Save size={16} />
              Save All Changes
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default BulkStockUpdateModal;
