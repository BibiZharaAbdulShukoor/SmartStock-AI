import { useMemo } from "react";
import {
  ShoppingBag,
  ChevronDown,
  CalendarDays,
  Wallet,
  Package,
  X,
  Pencil,
} from "lucide-react";

export default function CustomerPurchaseSection({
  enabled,
  onToggle,
  purchaseData,
  onChange,
  dresses = [],
  editingPurchase = false,
  onCancelEdit,
  availableStock,
}) {
  const categories = useMemo(
    () => [
      ...new Set(
        dresses.map((dress) => dress.category?.trim()).filter(Boolean),
      ),
    ],
    [dresses],
  );

  const colors = useMemo(
    () => [...new Set(dresses.map((dress) => dress.color).filter(Boolean))],
    [dresses],
  );

  const sizes = useMemo(
    () => [
      ...new Set(dresses.map((dress) => dress.size?.trim()).filter(Boolean)),
    ],
    [dresses],
  );

  const selectedDress = dresses.find(
    (dress) => String(dress.id) === String(purchaseData.dressId),
  );

  const stock = selectedDress
    ? Number(
        availableStock ?? selectedDress.quantity ?? selectedDress.stock ?? 0,
      )
    : 0;

  const handleDressSelect = (event) => {
    const dress = dresses.find(
      (item) => String(item.id) === String(event.target.value),
    );

    onChange("dressId", event.target.value);

    if (!dress) return;

    onChange("category", dress.category || "");
    onChange("color", dress.color || "");
    onChange("size", dress.size || "");
    onChange("price", String(dress.price ?? ""));
  };

  const handleQuantityChange = (event) => {
    const value = event.target.value;

    if (value === "") {
      onChange("quantity", "");
      return;
    }

    const quantity = Number(value);

    if (!Number.isInteger(quantity) || quantity < 1) return;

    if (quantity <= stock) {
      onChange("quantity", value);
    }
  };

  const total =
    Number(purchaseData.price || 0) * Number(purchaseData.quantity || 0);

  const inputClass =
    "mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--heading)] outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/10";

  const labelClass = "text-sm font-medium text-[var(--heading)]";

  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <ShoppingBag size={19} className="text-[var(--primary)]" />

          <div>
            <h2 className="text-lg font-bold text-[var(--heading)]">
              Purchase Information
            </h2>

            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Add a new purchase or edit an existing purchase.
            </p>
          </div>
        </div>

        {!editingPurchase && (
          <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-[var(--heading)]">
            <input
              type="checkbox"
              checked={enabled}
              onChange={(event) => onToggle(event.target.checked)}
              className="h-4 w-4 accent-[var(--primary)]"
            />
            Add Purchase
          </label>
        )}
      </div>

      {editingPurchase && (
        <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-blue-800">
            <Pencil size={17} />
            Editing Existing Purchase
          </div>

          <button
            type="button"
            onClick={onCancelEdit}
            className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-semibold text-blue-800 hover:bg-blue-100"
          >
            <X size={15} />
            Cancel
          </button>
        </div>
      )}

      {enabled && (
        <div className="mt-6 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className={labelClass}>
              Dress Name *
              <select
                value={purchaseData.dressId}
                onChange={handleDressSelect}
                required
                className={inputClass}
              >
                <option value="">Select Dress</option>

                {dresses.map((dress) => (
                  <option key={dress.id} value={dress.id}>
                    {dress.name}
                  </option>
                ))}
              </select>
            </label>

            <label className={labelClass}>
              Category *
              <select
                value={purchaseData.category}
                onChange={(event) => onChange("category", event.target.value)}
                required
                className={inputClass}
              >
                <option value="">Select Category</option>

                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </label>

            <label className={labelClass}>
              Color *
              <select
                value={purchaseData.color}
                onChange={(event) => onChange("color", event.target.value)}
                required
                className={inputClass}
              >
                <option value="">Select Color</option>

                {colors.map((color) => (
                  <option key={color} value={color}>
                    {color}
                  </option>
                ))}
              </select>
            </label>

            <label className={labelClass}>
              Size *
              <select
                value={purchaseData.size}
                onChange={(event) => onChange("size", event.target.value)}
                required
                className={inputClass}
              >
                <option value="">Select Size</option>

                {sizes.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </label>

            <label className={labelClass}>
              Quantity *
              <input
                type="number"
                min="1"
                max={stock}
                value={purchaseData.quantity}
                onChange={handleQuantityChange}
                required
                className={inputClass}
              />
              {selectedDress && (
                <span className="mt-1 flex items-center gap-1 text-xs text-[var(--text-secondary)]">
                  <Package size={13} />
                  Available stock: {stock}
                </span>
              )}
            </label>

            <label className={labelClass}>
              Unit Price *
              <input
                type="number"
                min="0"
                step="0.01"
                value={purchaseData.price}
                onChange={(event) => onChange("price", event.target.value)}
                required
                className={inputClass}
                placeholder="Enter price"
              />
            </label>

            <label className={labelClass}>
              Purchase Date *
              <span className="mt-2 flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3">
                <CalendarDays
                  size={17}
                  className="text-[var(--text-secondary)]"
                />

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
              Payment Method *
              <span className="mt-2 flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3">
                <Wallet size={17} className="text-[var(--text-secondary)]" />

                <select
                  value={purchaseData.paymentMethod}
                  onChange={(event) =>
                    onChange("paymentMethod", event.target.value)
                  }
                  className="w-full bg-transparent py-3 text-sm text-[var(--heading)] outline-none"
                >
                  <option value="Cash">Cash</option>
                  <option value="Card">Card</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                  <option value="Online Payment">Online Payment</option>
                </select>
              </span>
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--background)] p-4">
            <div>
              <p className="text-sm text-[var(--text-secondary)]">
                Purchase Total
              </p>

              <p className="mt-1 text-xl font-bold text-[var(--heading)]">
                ${Number.isFinite(total) ? total.toFixed(2) : "0.00"}
              </p>
            </div>

            <span className="rounded-lg bg-[var(--light-beige)] px-3 py-2 text-xs font-semibold text-[var(--primary)]">
              {editingPurchase ? "Existing Purchase" : "New Purchase"}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
