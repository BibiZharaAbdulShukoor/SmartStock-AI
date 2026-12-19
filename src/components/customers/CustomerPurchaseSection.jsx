import { ShoppingBag, CalendarDays, Package } from "lucide-react";

export default function CustomerPurchaseSection({
  enabled,
  onToggle,
  purchaseData,
  onChange,
  dresses = [],
}) {
  const selectedDress = dresses.find(
    (dress) => String(dress.id) === String(purchaseData.dressId)
  );

  const quantity = Number(purchaseData.quantity) || 0;
  const price = Number(purchaseData.price) || 0;
  const total = quantity * price;

  const availableStock = Number(
    selectedDress?.quantity ?? selectedDress?.stock ?? 0
  );

  const inputClass =
    "mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--heading)] outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/10";

  const labelClass = "text-sm font-medium text-[var(--heading)]";

  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <ShoppingBag size={19} className="text-[var(--primary)]" />
            <h2 className="text-lg font-bold text-[var(--heading)]">
              Purchase Information
            </h2>
          </div>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Enter the actual purchase details for an in-store sale.
          </p>
        </div>

        <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[var(--heading)]">
          <input
            type="checkbox"
            checked={enabled}
            onChange={(event) => onToggle(event.target.checked)}
            className="h-4 w-4 accent-[var(--primary)]"
          />
          Record a purchase
        </label>
      </div>

      {enabled && (
        <div className="mt-6 space-y-5">
          <label className={labelClass}>
            Select Dress *
            <select
              value={purchaseData.dressId}
              onChange={(event) => {
                onChange("dressId", event.target.value);
                onChange("category", "");
                onChange("color", "");
                onChange("size", "");
                onChange("price", "");
                onChange("quantity", "1");
              }}
              required
              className={inputClass}
            >
              <option value="">Choose a dress</option>
              {dresses.map((dress) => {
                const stock = Number(dress.quantity ?? dress.stock ?? 0);

                return (
                  <option
                    key={dress.id}
                    value={dress.id}
                    disabled={stock < 1}
                  >
                    {dress.name} - {stock} available
                  </option>
                );
              })}
            </select>
          </label>

          {selectedDress && (
            <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--background)] p-4 text-sm">
              <Package size={18} className="text-[var(--primary)]" />
              <span className="text-[var(--heading)]">
                Available stock for {selectedDress.name}:
                <strong className="ml-1">{availableStock}</strong>
              </span>
            </div>
          )}

          <div className="grid gap-5 sm:grid-cols-2">
            <label className={labelClass}>
              Category *
              <input
                type="text"
                value={purchaseData.category || ""}
                onChange={(event) => onChange("category", event.target.value)}
                placeholder="Enter dress category"
                required
                className={inputClass}
              />
            </label>

            <label className={labelClass}>
              Color *
              <input
                type="text"
                value={purchaseData.color || ""}
                onChange={(event) => onChange("color", event.target.value)}
                placeholder="Enter purchased color"
                required
                className={inputClass}
              />
            </label>

            <label className={labelClass}>
              Size *
              <input
                type="text"
                value={purchaseData.size || ""}
                onChange={(event) => onChange("size", event.target.value)}
                placeholder="Enter purchased size"
                required
                className={inputClass}
              />
            </label>

            <label className={labelClass}>
              Quantity *
              <input
                type="number"
                min="1"
                max={availableStock || undefined}
                value={purchaseData.quantity}
                onChange={(event) => onChange("quantity", event.target.value)}
                required
                className={inputClass}
              />
            </label>

            <label className={labelClass}>
              Purchase Date *
              <span className="mt-2 flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3">
                <CalendarDays size={17} className="text-[var(--text-secondary)]" />
                <input
                  type="date"
                  value={purchaseData.purchaseDate}
                  onChange={(event) =>
                    onChange("purchaseDate", event.target.value)
                  }
                  required
                  className="w-full bg-transparent py-3 text-sm text-[var(--heading)] outline-none"
                />
              </span>
            </label>

            <label className={labelClass}>
              Unit Price *
              <input
                type="number"
                min="0"
                step="0.01"
                value={purchaseData.price}
                onChange={(event) => onChange("price", event.target.value)}
                placeholder="Enter actual selling price"
                required
                className={inputClass}
              />
            </label>

            <label className={labelClass}>
              Payment Method
              <select
                value={purchaseData.paymentMethod}
                onChange={(event) =>
                  onChange("paymentMethod", event.target.value)
                }
                className={inputClass}
              >
                <option value="Cash">Cash</option>
                <option value="Card">Card</option>
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="Online">Online</option>
              </select>
            </label>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-[var(--light-beige)] p-4">
            <span className="text-sm font-semibold text-[var(--heading)]">
              Purchase Total
            </span>
            <span className="text-xl font-bold text-[var(--primary)]">
              {Number.isFinite(total) ? total.toFixed(2) : "0.00"}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}

