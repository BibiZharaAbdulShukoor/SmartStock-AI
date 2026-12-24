import { useMemo } from "react";
import {
  ShoppingBag,
  CalendarDays,
  Wallet,
  Package,
  X,
  Pencil,
  Check,
} from "lucide-react";

const normalizeOptions = (options, type = "general") => {
  if (!Array.isArray(options)) {
    if (options === undefined || options === null || options === "") {
      return [];
    }

    return [String(options).trim()].filter(Boolean);
  }

  const normalized = options
    .map((option) => {
      if (typeof option === "string" || typeof option === "number") {
        return String(option).trim();
      }

      if (option && typeof option === "object") {
        const keys =
          type === "color"
            ? ["name", "label", "value", "color", "colorName", "title"]
            : type === "size"
              ? ["name", "label", "value", "size", "sizeName", "title"]
              : ["name", "label", "value", "title"];

        for (const key of keys) {
          if (
            option[key] !== undefined &&
            option[key] !== null &&
            String(option[key]).trim() !== ""
          ) {
            return String(option[key]).trim();
          }
        }
      }

      return "";
    })
    .filter(Boolean);

  return [...new Set(normalized)];
};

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

  const selectedDress = useMemo(
    () =>
      dresses.find(
        (dress) => String(dress.id) === String(purchaseData.dressId),
      ),
    [dresses, purchaseData.dressId],
  );

  const selectedSizes = useMemo(() => {
    if (!selectedDress) return [];

    return normalizeOptions(
      selectedDress.sizes?.length
        ? selectedDress.sizes
        : selectedDress.size
          ? [selectedDress.size]
          : [],
      "size",
    );
  }, [selectedDress]);

  const selectedColors = useMemo(() => {
    if (!selectedDress) return [];

    return normalizeOptions(
      selectedDress.colors?.length
        ? selectedDress.colors
        : selectedDress.color
          ? [selectedDress.color]
          : [],
      "color",
    );
  }, [selectedDress]);

  const stock = selectedDress
    ? Number(
        availableStock ?? selectedDress.quantity ?? selectedDress.stock ?? 0,
      )
    : 0;

  const sizeQuantities = purchaseData.sizeQuantities || {};

  const totalQuantity = Object.values(sizeQuantities).reduce(
    (sum, quantity) => sum + Number(quantity || 0),
    0,
  );

  const selectedSizeRows = selectedSizes.filter(
    (size) => Number(sizeQuantities[size] || 0) > 0,
  );

  const handleDressSelect = (event) => {
    const dressId = event.target.value;

    const dress = dresses.find((item) => String(item.id) === String(dressId));

    onChange("dressId", dressId);
    onChange("sizeQuantities", {});
    onChange("quantity", "");

    if (!dress) {
      onChange("category", "");
      onChange("color", "");
      onChange("size", "");
      onChange("price", "");
      return;
    }

    const colors = normalizeOptions(
      dress.colors?.length ? dress.colors : dress.color ? [dress.color] : [],
      "color",
    );

    onChange("category", dress.category || "");
    onChange("color", colors[0] || "");
    onChange("size", "");
    onChange("price", String(dress.price ?? ""));
  };

  const handleSizeQuantity = (size, value) => {
    const quantity = value === "" ? "" : Math.max(0, Number(value));

    const updated = {
      ...sizeQuantities,
      [size]: quantity,
    };

    const newTotal = Object.values(updated).reduce(
      (sum, item) => sum + Number(item || 0),
      0,
    );

    if (newTotal > stock) return;

    if (Number(quantity) === 0 || quantity === "") {
      delete updated[size];
    }

    onChange("sizeQuantities", updated);
    onChange("quantity", String(newTotal));

    const firstSelectedSize = Object.keys(updated)[0] || "";

    onChange("size", firstSelectedSize);
  };

  const total = Number(purchaseData.price || 0) * totalQuantity;

  const inputClass =
    "mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--heading)] outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/10";

  const labelClass = "text-sm font-medium text-[var(--heading)]";

  const optionButtonClass = (selected) =>
    `flex items-center justify-between gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
      selected
        ? "border-[var(--primary)] bg-[var(--primary)] text-white shadow-sm"
        : "border-[var(--border)] bg-[var(--background)] text-[var(--heading)] hover:border-[var(--primary)]"
    }`;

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
              {editingPurchase
                ? "Update the existing customer purchase."
                : "Add an optional in-store purchase."}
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

          {onCancelEdit && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-semibold text-blue-800 transition hover:bg-blue-100"
            >
              <X size={15} />
              Cancel
            </button>
          )}
        </div>
      )}

      {enabled && (
        <div className="mt-6 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className={labelClass}>
              Dress Name *
              <select
                value={purchaseData.dressId || ""}
                onChange={handleDressSelect}
                required
                className={inputClass}
              >
                <option value="">Select Dress</option>

                {dresses.map((dress) => (
                  <option key={dress.id} value={dress.id}>
                    {dress.name} {dress.sku ? `(${dress.sku})` : ""}
                  </option>
                ))}
              </select>
            </label>

            <label className={labelClass}>
              Category *
              <select
                value={purchaseData.category || ""}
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

            <div>
              <label className={labelClass}>Color *</label>

              {!selectedDress ? (
                <p className="mt-2 rounded-xl border border-[var(--border)] p-3 text-sm">
                  First select a dress.
                </p>
              ) : (
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedColors.map((color) => {
                    const selected = purchaseData.color === color;

                    return (
                      <button
                        key={color}
                        type="button"
                        onClick={() => onChange("color", color)}
                        className={optionButtonClass(selected)}
                      >
                        {color}

                        {selected && <Check size={15} />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* SIZE QUANTITIES */}

          <div className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-4">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-semibold text-[var(--heading)]">
                  Select Sizes & Quantities *
                </h3>

                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Enter the quantity required for each size.
                </p>
              </div>

              <span className="rounded-lg bg-[var(--light-beige)] px-3 py-2 text-xs font-semibold text-[var(--primary)]">
                Total: {totalQuantity} / {stock}
              </span>
            </div>

            {!selectedDress ? (
              <p className="text-sm text-[var(--text-secondary)]">
                First select a dress.
              </p>
            ) : selectedSizes.length === 0 ? (
              <p className="text-sm text-[var(--text-secondary)]">
                No sizes available.
              </p>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {selectedSizes.map((size) => {
                  const quantity = sizeQuantities[size] || "";

                  return (
                    <div
                      key={size}
                      className={`rounded-xl border p-3 transition ${
                        Number(quantity) > 0
                          ? "border-[var(--primary)] bg-[var(--surface)]"
                          : "border-[var(--border)] bg-[var(--surface)]"
                      }`}
                    >
                      <div className="mb-3 flex items-center justify-between">
                        <span className="font-bold text-[var(--heading)]">
                          Size {size}
                        </span>

                        {Number(quantity) > 0 && (
                          <Check size={17} className="text-[var(--primary)]" />
                        )}
                      </div>

                      <label className="text-xs text-[var(--text-secondary)]">
                        Quantity
                        <input
                          type="number"
                          min="0"
                          max={stock}
                          value={quantity}
                          placeholder="0"
                          onChange={(event) =>
                            handleSizeQuantity(size, event.target.value)
                          }
                          className="mt-2 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm text-[var(--heading)] outline-none focus:border-[var(--primary)]"
                        />
                      </label>
                    </div>
                  );
                })}
              </div>
            )}

            {selectedSizeRows.length > 0 && (
              <div className="mt-4 rounded-lg bg-[var(--light-beige)] p-3">
                <p className="mb-2 text-xs font-semibold text-[var(--primary)]">
                  Selected Sizes
                </p>

                <div className="flex flex-wrap gap-2">
                  {selectedSizeRows.map((size) => (
                    <span
                      key={size}
                      className="rounded-lg bg-[var(--surface)] px-3 py-2 text-xs font-semibold text-[var(--heading)]"
                    >
                      {size}: {sizeQuantities[size]}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* PRICE AND PAYMENT */}

          <div className="grid gap-5 sm:grid-cols-2">
            <label className={labelClass}>
              Total Quantity
              <input
                type="number"
                value={totalQuantity}
                readOnly
                className={`${inputClass} opacity-80`}
              />
              <span className="mt-1 flex items-center gap-1 text-xs text-[var(--text-secondary)]">
                <Package size={13} />
                Available stock: {stock}
              </span>
            </label>

            <label className={labelClass}>
              Unit Price *
              <input
                type="number"
                min="0"
                step="0.01"
                value={purchaseData.price || ""}
                onChange={(event) => onChange("price", event.target.value)}
                required
                className={inputClass}
                placeholder="Enter price"
              />
            </label>

            <label className={labelClass}>
              Purchase Date *
              <span className="mt-2 flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3">
                <CalendarDays size={17} />

                <input
                  type="date"
                  value={purchaseData.purchaseDate || ""}
                  onChange={(event) =>
                    onChange("purchaseDate", event.target.value)
                  }
                  required
                  className="w-full bg-transparent py-3 text-sm outline-none"
                />
              </span>
            </label>

            <label className={labelClass}>
              Payment Method *
              <span className="mt-2 flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3">
                <Wallet size={17} />

                <select
                  value={purchaseData.paymentMethod || "Cash"}
                  onChange={(event) =>
                    onChange("paymentMethod", event.target.value)
                  }
                  className="w-full bg-transparent py-3 text-sm outline-none"
                >
                  <option value="Cash">Cash</option>
                  <option value="Card">Card</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                  <option value="Online Payment">Online Payment</option>
                </select>
              </span>
            </label>
          </div>

          {/* PURCHASE TOTAL */}

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--background)] p-4">
            <div>
              <p className="text-sm text-[var(--text-secondary)]">
                Purchase Total
              </p>

              <p className="mt-1 text-xl font-bold text-[var(--heading)]">
                ${Number.isFinite(total) ? total.toFixed(2) : "0.00"}
              </p>

              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                {totalQuantity} item(s) × $
                {Number(purchaseData.price || 0).toFixed(2)}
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
