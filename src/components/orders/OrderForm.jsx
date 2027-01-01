import { useState } from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  ShoppingBag,
  CreditCard,
  FileText,
  Package,
  Palette,
  Ruler,
  X,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  CalendarDays,
} from "lucide-react";

/* =========================================
   DATE HELPERS
========================================= */

const getToday = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

/* =========================================
   MAIN ORDER FORM
========================================= */

const OrderForm = ({
  formData,
  onChange,
  onSubmit,
  onCancel,
  dresses = [],
  submitLabel = "Create Order",
}) => {
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const today = getToday();

  /* =========================================
     SELECTED DRESS
  ========================================= */

  const selectedDress = dresses.find(
    (dress) => String(dress.id) === String(formData?.dressId),
  );

  const variants = Array.isArray(selectedDress?.variants)
    ? selectedDress.variants
    : [];

  const hasVariants = variants.length > 0;

  /* =========================================
     AVAILABLE COLORS
  ========================================= */

  const availableColors = hasVariants
    ? [
        ...new Set(
          variants
            .filter((variant) => Number(variant.quantity) > 0)
            .map((variant) => variant.color)
            .filter(Boolean),
        ),
      ]
    : selectedDress?.colors?.length
      ? selectedDress.colors
      : selectedDress?.color
        ? [selectedDress.color]
        : [];

  /* =========================================
     AVAILABLE SIZES
  ========================================= */

  const availableSizes = hasVariants
    ? [
        ...new Set(
          variants
            .filter(
              (variant) =>
                variant.color === formData?.color &&
                Number(variant.quantity) > 0,
            )
            .map((variant) => variant.size)
            .filter(Boolean),
        ),
      ]
    : selectedDress?.sizes?.length
      ? selectedDress.sizes
      : selectedDress?.size
        ? [selectedDress.size]
        : [];

  /* =========================================
     SELECTED VARIANT
  ========================================= */

  const selectedVariant = hasVariants
    ? variants.find(
        (variant) =>
          variant.color === formData?.color && variant.size === formData?.size,
      )
    : null;

  /* =========================================
     AVAILABLE STOCK
  ========================================= */

  const availableStock = hasVariants
    ? Number(selectedVariant?.quantity || 0)
    : Number(selectedDress?.quantity ?? selectedDress?.stock ?? 0);

  const totalDressStock = hasVariants
    ? variants.reduce(
        (total, variant) => total + Number(variant.quantity || 0),
        0,
      )
    : Number(selectedDress?.quantity ?? selectedDress?.stock ?? 0);

  /* =========================================
     HANDLE CHANGES
  ========================================= */

  const handleChange = (event) => {
    const { name, value } = event.target;

    if (name === "dressId") {
      const dress = dresses.find((item) => String(item.id) === String(value));

      if (!dress) {
        onChange?.({
          ...formData,
          dressId: "",
          dressName: "",
          color: "",
          size: "",
          price: "",
          quantity: 1,
        });
        return;
      }

      const dressVariants = Array.isArray(dress.variants) ? dress.variants : [];

      let firstColor = "";
      let firstSize = "";

      if (dressVariants.length > 0) {
        const firstVariant = dressVariants.find(
          (variant) => Number(variant.quantity) > 0,
        );

        firstColor = firstVariant?.color || "";
        firstSize = firstVariant?.size || "";
      } else {
        firstColor = dress.colors?.[0] || dress.color || "";
        firstSize = dress.sizes?.[0] || dress.size || "";
      }

      onChange?.({
        ...formData,
        dressId: value,
        dressName: dress.name || "",
        price: dress.price ?? "",
        color: firstColor,
        size: firstSize,
        quantity: 1,
      });

      return;
    }

    if (name === "color") {
      let nextSize = "";

      if (hasVariants) {
        const firstVariant = variants.find(
          (variant) => variant.color === value && Number(variant.quantity) > 0,
        );

        nextSize = firstVariant?.size || "";
      } else {
        nextSize = availableSizes[0] || formData?.size || "";
      }

      onChange?.({
        ...formData,
        color: value,
        size: nextSize,
        quantity: 1,
      });

      return;
    }

    if (name === "size") {
      onChange?.({
        ...formData,
        size: value,
        quantity: 1,
      });

      return;
    }

    if (name === "quantity") {
      if (value === "") {
        onChange?.({
          ...formData,
          quantity: "",
        });
        return;
      }

      const quantity = Number(value);

      if (!Number.isInteger(quantity) || quantity < 1) return;
      if (quantity > availableStock) return;

      onChange?.({
        ...formData,
        quantity,
      });

      return;
    }

    onChange?.({
      ...formData,
      [name]: value,
    });
  };

  /* =========================================
     STOCK STATUS
  ========================================= */

  const getStockStatus = (quantity) => {
    const amount = Number(quantity) || 0;

    if (amount <= 0) return "Out of Stock";
    if (amount <= 5) return "Low Stock";

    return "In Stock";
  };

  const stockStatus = getStockStatus(availableStock);

  /* =========================================
     VALIDATE BEFORE CONFIRMATION
  ========================================= */

  const handleOpenConfirmation = (event) => {
    event.preventDefault();

    if (!selectedDress) {
      alert("Please select a dress.");
      return;
    }

    if (!formData?.customerName?.trim()) {
      alert("Please enter the customer name.");
      return;
    }

    if (!formData?.customerPhone?.trim()) {
      alert("Please enter the customer phone number.");
      return;
    }

    if (!formData?.shippingAddress?.trim()) {
      alert("Please enter the shipping address.");
      return;
    }

    if (!formData?.expectedDeliveryDate) {
      alert("Please select an expected delivery date.");
      return;
    }

    if (formData.expectedDeliveryDate < today) {
      alert("Delivery date cannot be in the past.");
      return;
    }

    if (!formData?.color || !formData?.size) {
      alert("Please select the dress color and size.");
      return;
    }

    const quantity = Number(formData?.quantity);

    if (!Number.isInteger(quantity) || quantity < 1) {
      alert("Please enter a valid quantity.");
      return;
    }

    if (availableStock <= 0) {
      alert("This dress variant is out of stock.");
      return;
    }

    if (quantity > availableStock) {
      alert("The requested quantity exceeds available stock.");
      return;
    }

    setShowConfirmation(true);
  };

  /* =========================================
     CONFIRM ORDER
  ========================================= */

  const handleConfirmOrder = async () => {
    if (submitting) return;

    setSubmitting(true);

    try {
      const result = await onSubmit?.({
        preventDefault: () => {},
      });

      if (result === false) {
        setShowConfirmation(false);
        return;
      }

      setShowConfirmation(false);
      setShowSuccess(true);
    } catch (error) {
      console.error("Order submission failed:", error);

      setShowConfirmation(false);

      alert("Unable to save the order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  /* =========================================
     CLOSE SUCCESS
  ========================================= */

  const handleCloseSuccess = () => {
    setShowSuccess(false);
    onCancel?.();
  };

  const totalAmount =
    Number(formData?.quantity || 0) * Number(formData?.price || 0);

  /* =========================================
     RENDER
  ========================================= */

  return (
    <>
      <form
        onSubmit={handleOpenConfirmation}
        className="space-y-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6"
      >
        {/* CUSTOMER INFORMATION */}

        <div>
          <h2 className="text-lg font-semibold text-[var(--heading)]">
            Customer Information
          </h2>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Enter the customer's contact and delivery details.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormField
            label="Customer Name"
            name="customerName"
            value={formData?.customerName}
            onChange={handleChange}
            placeholder="Enter customer name"
            icon={User}
            required
          />

          <FormField
            label="Email Address"
            name="customerEmail"
            type="email"
            value={formData?.customerEmail}
            onChange={handleChange}
            placeholder="customer@example.com"
            icon={Mail}
          />

          <FormField
            label="Phone Number"
            name="customerPhone"
            value={formData?.customerPhone}
            onChange={handleChange}
            placeholder="Enter customer phone"
            icon={Phone}
            required
          />

          <FormField
            label="Shipping Address"
            name="shippingAddress"
            value={formData?.shippingAddress}
            onChange={handleChange}
            placeholder="Street, city, country"
            icon={MapPin}
            required
          />

          {/* EXPECTED DELIVERY DATE */}

          <FormField
            label="Expected Delivery Date *"
            name="expectedDeliveryDate"
            type="date"
            value={formData?.expectedDeliveryDate || ""}
            onChange={handleChange}
            min={today}
            icon={CalendarDays}
            required
          />

          {/* SELECT DRESS */}

          <div>
            <label
              htmlFor="dressId"
              className="mb-2 block text-sm font-medium text-[var(--heading)]"
            >
              Select Dress *
            </label>

            <div className="relative">
              <ShoppingBag
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
              />

              <select
                id="dressId"
                name="dressId"
                value={formData?.dressId || ""}
                onChange={handleChange}
                required
                className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] pl-10 pr-3 text-sm text-[var(--heading)] outline-none focus:border-[var(--primary)]"
              >
                <option value="">Choose a dress</option>

                {dresses.map((dress) => {
                  const stock =
                    Array.isArray(dress.variants) && dress.variants.length > 0
                      ? dress.variants.reduce(
                          (total, variant) =>
                            total + Number(variant.quantity || 0),
                          0,
                        )
                      : Number(dress.quantity ?? dress.stock ?? 0);

                  return (
                    <option
                      key={dress.id}
                      value={dress.id}
                      disabled={stock <= 0}
                    >
                      {dress.name} —{" "}
                      {stock > 0 ? `${stock} in stock` : "Out of stock"}
                    </option>
                  );
                })}
              </select>
            </div>
          </div>

          {/* SELECT COLOR */}

          <div>
            <label
              htmlFor="color"
              className="mb-2 flex items-center gap-2 text-sm font-medium text-[var(--heading)]"
            >
              <Palette size={16} />
              Select Color *
            </label>

            <select
              id="color"
              name="color"
              value={formData?.color || ""}
              onChange={handleChange}
              required
              disabled={!selectedDress || availableColors.length === 0}
              className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--heading)] outline-none focus:border-[var(--primary)] disabled:opacity-60"
            >
              <option value="">Choose a color</option>

              {availableColors.map((color) => {
                const colorStock = hasVariants
                  ? variants
                      .filter((variant) => variant.color === color)
                      .reduce(
                        (total, variant) =>
                          total + Number(variant.quantity || 0),
                        0,
                      )
                  : totalDressStock;

                return (
                  <option key={color} value={color}>
                    {color} — {colorStock} available
                  </option>
                );
              })}
            </select>
          </div>

          {/* SELECT SIZE */}

          <div>
            <label
              htmlFor="size"
              className="mb-2 flex items-center gap-2 text-sm font-medium text-[var(--heading)]"
            >
              <Ruler size={16} />
              Select Size *
            </label>

            <select
              id="size"
              name="size"
              value={formData?.size || ""}
              onChange={handleChange}
              required
              disabled={!selectedDress || availableSizes.length === 0}
              className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--heading)] outline-none focus:border-[var(--primary)] disabled:opacity-60"
            >
              <option value="">Choose a size</option>

              {availableSizes.map((size) => {
                const sizeStock = hasVariants
                  ? variants
                      .filter(
                        (variant) =>
                          variant.color === formData?.color &&
                          variant.size === size,
                      )
                      .reduce(
                        (total, variant) =>
                          total + Number(variant.quantity || 0),
                        0,
                      )
                  : totalDressStock;

                return (
                  <option key={size} value={size}>
                    {size} — {sizeStock} available
                  </option>
                );
              })}
            </select>
          </div>

          {/* QUANTITY */}

          <FormField
            label="Quantity"
            name="quantity"
            type="number"
            value={formData?.quantity ?? 1}
            onChange={handleChange}
            min="1"
            max={availableStock}
            icon={ShoppingBag}
            required
          />

          {/* PRICE */}

          <FormField
            label="Unit Price ($)"
            name="price"
            type="number"
            value={formData?.price ?? ""}
            icon={CreditCard}
            min="0"
            step="0.01"
            readOnly
          />

          {/* PAYMENT METHOD */}

          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--heading)]">
              Payment Method
            </label>

            <select
              name="paymentMethod"
              value={formData?.paymentMethod || "Cash"}
              onChange={handleChange}
              className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--heading)] outline-none focus:border-[var(--primary)]"
            >
              <option value="Cash">Cash</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Card">Card</option>
              <option value="Online">Online</option>
            </select>
          </div>

          {/* PAYMENT STATUS */}

          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--heading)]">
              Payment Status
            </label>

            <select
              name="paymentStatus"
              value={formData?.paymentStatus || "Pending"}
              onChange={handleChange}
              className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--heading)] outline-none focus:border-[var(--primary)]"
            >
              <option value="Pending">Pending</option>
              <option value="Paid">Paid</option>
              <option value="Partial">Partial</option>
              <option value="Failed">Failed</option>
            </select>
          </div>

          {/* ORDER STATUS */}

          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--heading)]">
              Order Status
            </label>

            <select
              name="orderStatus"
              value={formData?.orderStatus || "Pending"}
              onChange={handleChange}
              className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--heading)] outline-none focus:border-[var(--primary)]"
            >
              <option value="Pending">Pending</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Processing">Processing</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
        </div>

        {/* VARIANT INVENTORY */}

        {selectedDress && (
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4">
            <div className="mb-4 flex items-center gap-2">
              <Package size={18} className="text-[var(--primary)]" />

              <h3 className="text-sm font-semibold text-[var(--heading)]">
                Selected Variant Inventory
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <InfoItem label="Dress" value={selectedDress.name} />
              <InfoItem label="Color" value={formData?.color || "-"} />
              <InfoItem label="Size" value={formData?.size || "-"} />
              <InfoItem label="Available Stock" value={availableStock} />
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3">
              <span className="text-xs text-[var(--text-secondary)]">
                Stock Status
              </span>

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  stockStatus === "Out of Stock"
                    ? "bg-red-100 text-red-700"
                    : stockStatus === "Low Stock"
                      ? "bg-amber-100 text-amber-700"
                      : "bg-green-100 text-green-700"
                }`}
              >
                {stockStatus}
              </span>
            </div>
          </div>
        )}

        {/* ORDER NOTES */}

        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-medium text-[var(--heading)]">
            <FileText size={17} />
            Order Notes
          </label>

          <textarea
            name="notes"
            value={formData?.notes || ""}
            onChange={handleChange}
            rows={4}
            placeholder="Add any special instructions..."
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] p-3 text-sm text-[var(--heading)] outline-none focus:border-[var(--primary)]"
          />
        </div>

        {/* ORDER SUMMARY */}

        {selectedDress && (
          <div className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-4">
            <h3 className="mb-3 text-sm font-semibold text-[var(--heading)]">
              Order Summary
            </h3>

            <div className="space-y-3 text-sm">
              <SummaryRow label="Dress" value={selectedDress.name} />
              <SummaryRow label="Color" value={formData?.color || "-"} />
              <SummaryRow label="Size" value={formData?.size || "-"} />
              <SummaryRow label="Quantity" value={formData?.quantity || 0} />

              <SummaryRow
                label="Expected Delivery"
                value={formData?.expectedDeliveryDate || "Not selected"}
              />

              <SummaryRow
                label="Unit Price"
                value={`$${Number(formData?.price || 0).toFixed(2)}`}
              />

              <div className="flex justify-between border-t border-[var(--border)] pt-3">
                <span className="font-semibold text-[var(--heading)]">
                  Order Subtotal
                </span>

                <strong className="text-lg font-bold text-[var(--primary)]">
                  ${totalAmount.toFixed(2)}
                </strong>
              </div>
            </div>
          </div>
        )}

        {/* FORM BUTTONS */}

        <div className="flex flex-col-reverse gap-3 border-t border-[var(--border)] pt-5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-[var(--border)] px-5 py-2.5 text-sm font-medium text-[var(--heading)] transition hover:bg-[var(--background)]"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={
              !selectedDress ||
              availableStock <= 0 ||
              !formData?.color ||
              !formData?.size ||
              !formData?.expectedDeliveryDate ||
              formData.expectedDeliveryDate < today ||
              Number(formData?.quantity) < 1 ||
              Number(formData?.quantity) > availableStock
            }
            className="rounded-xl bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {submitLabel}
          </button>
        </div>
      </form>

      {/* ORDER CONFIRMATION MODAL */}

      {showConfirmation && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !submitting) {
              setShowConfirmation(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-order-title"
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] p-5">
              <div>
                <h2
                  id="confirm-order-title"
                  className="text-lg font-bold text-[var(--heading)]"
                >
                  Confirm Order
                </h2>

                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Review your order before submitting.
                </p>
              </div>

              <button
                type="button"
                disabled={submitting}
                onClick={() => setShowConfirmation(false)}
                className="rounded-full p-2 text-[var(--text-secondary)] transition hover:bg-[var(--background)] disabled:opacity-50"
              >
                <X size={20} />
              </button>
            </div>

            <div className="px-6 pt-6 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--light-beige)]">
                <CheckCircle size={34} className="text-[var(--primary)]" />
              </div>

              <h3 className="mt-4 text-xl font-bold text-[var(--heading)]">
                Ready to Create Order?
              </h3>

              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                Please check all the information below.
              </p>
            </div>

            {/* CUSTOMER DETAILS */}

            <div className="mx-5 mt-5 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4">
              <h4 className="mb-3 text-sm font-semibold text-[var(--heading)]">
                Customer Information
              </h4>

              <div className="space-y-3">
                <ConfirmRow label="Customer" value={formData?.customerName} />
                <ConfirmRow label="Phone" value={formData?.customerPhone} />
                <ConfirmRow
                  label="Email"
                  value={formData?.customerEmail || "-"}
                />
                <ConfirmRow label="Address" value={formData?.shippingAddress} />
              </div>
            </div>

            {/* DRESS DETAILS */}

            <div className="mx-5 mt-4 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4">
              <h4 className="mb-3 text-sm font-semibold text-[var(--heading)]">
                Dress Information
              </h4>

              <div className="space-y-3">
                <ConfirmRow label="Dress Name" value={selectedDress?.name} />
                <ConfirmRow label="Color" value={formData?.color} />
                <ConfirmRow label="Size" value={formData?.size} />
                <ConfirmRow label="Available Stock" value={availableStock} />
                <ConfirmRow label="Order Quantity" value={formData?.quantity} />
                <ConfirmRow
                  label="Expected Delivery Date"
                  value={formData?.expectedDeliveryDate}
                />
                <ConfirmRow
                  label="Unit Price"
                  value={`$${Number(formData?.price || 0).toFixed(2)}`}
                />
              </div>
            </div>

            {/* PAYMENT DETAILS */}

            <div className="mx-5 mt-4 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4">
              <h4 className="mb-3 text-sm font-semibold text-[var(--heading)]">
                Payment Information
              </h4>

              <div className="space-y-3">
                <ConfirmRow
                  label="Payment Method"
                  value={formData?.paymentMethod || "Cash"}
                />

                <ConfirmRow
                  label="Payment Status"
                  value={formData?.paymentStatus || "Pending"}
                />

                <ConfirmRow
                  label="Order Status"
                  value={formData?.orderStatus || "Pending"}
                />

                <div className="flex justify-between border-t border-[var(--border)] pt-3">
                  <span className="font-semibold text-[var(--heading)]">
                    Total Amount
                  </span>

                  <span className="text-xl font-bold text-[var(--primary)]">
                    ${totalAmount.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            <div className="mx-5 mt-4 flex gap-2 rounded-xl bg-amber-50 p-3 text-xs text-amber-700">
              <AlertCircle size={18} className="shrink-0" />

              <p>
                Please make sure all details are correct. Confirming will submit
                this order.
              </p>
            </div>

            <div className="flex gap-3 p-5">
              <button
                type="button"
                disabled={submitting}
                onClick={() => setShowConfirmation(false)}
                className="flex-1 rounded-xl border border-[var(--border)] px-4 py-3 text-sm font-semibold text-[var(--heading)] transition hover:bg-[var(--background)] disabled:opacity-50"
              >
                Go Back
              </button>

              <button
                type="button"
                disabled={submitting}
                onClick={handleConfirmOrder}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  "Creating..."
                ) : (
                  <>
                    <CheckCircle size={17} />
                    Confirm Order
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ORDER SUCCESS MODAL */}

      {showSuccess && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-success-title"
            className="w-full max-w-md rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-7 text-center shadow-2xl sm:p-9"
          >
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-100">
              <CheckCircle
                size={55}
                strokeWidth={2}
                className="text-green-600"
              />
            </div>

            <h2
              id="order-success-title"
              className="mt-6 text-2xl font-bold text-[var(--heading)]"
            >
              Order Saved Successfully!
            </h2>

            <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
              Your order has been created successfully. All order information
              has been saved.
            </p>

            <div className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4 text-left">
              <div className="space-y-3">
                <ConfirmRow label="Customer" value={formData?.customerName} />
                <ConfirmRow label="Dress" value={selectedDress?.name} />
                <ConfirmRow label="Quantity" value={formData?.quantity} />

                <ConfirmRow
                  label="Expected Delivery"
                  value={formData?.expectedDeliveryDate}
                />

                <div className="flex items-center justify-between border-t border-[var(--border)] pt-3">
                  <span className="text-sm font-semibold text-[var(--heading)]">
                    Total Amount
                  </span>

                  <span className="text-lg font-bold text-green-600">
                    ${totalAmount.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCloseSuccess}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
            >
              Done
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

/* =========================================
   REUSABLE FORM FIELD
========================================= */

const FormField = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  icon: Icon,
  required = false,
  min,
  max,
  step,
  readOnly = false,
}) => (
  <div>
    <label
      htmlFor={name}
      className="mb-2 block text-sm font-medium text-[var(--heading)]"
    >
      {label}
    </label>

    <div className="relative">
      {Icon && (
        <Icon
          size={17}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
        />
      )}

      <input
        id={name}
        name={name}
        type={type}
        value={value ?? ""}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        min={min}
        max={max}
        step={step}
        readOnly={readOnly}
        className={`h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] pr-3 text-sm text-[var(--heading)] outline-none focus:border-[var(--primary)] ${
          Icon ? "pl-10" : "pl-3"
        } ${readOnly ? "cursor-not-allowed opacity-80" : ""}`}
      />
    </div>
  </div>
);

/* =========================================
   INFORMATION ITEM
========================================= */

const InfoItem = ({ label, value }) => (
  <div>
    <p className="text-xs text-[var(--text-secondary)]">{label}</p>

    <p className="mt-1 truncate text-sm font-semibold text-[var(--heading)]">
      {value ?? "-"}
    </p>
  </div>
);

/* =========================================
   SUMMARY ROW
========================================= */

const SummaryRow = ({ label, value }) => (
  <div className="flex justify-between gap-3">
    <span className="text-[var(--text-secondary)]">{label}</span>

    <span className="text-right font-medium text-[var(--heading)]">
      {value ?? "-"}
    </span>
  </div>
);

/* =========================================
   CONFIRMATION ROW
========================================= */

const ConfirmRow = ({ label, value }) => (
  <div className="flex items-start justify-between gap-4">
    <span className="shrink-0 text-xs text-[var(--text-secondary)]">
      {label}
    </span>

    <span className="text-right text-sm font-semibold text-[var(--heading)]">
      {value ?? "-"}
    </span>
  </div>
);

export default OrderForm;
