import {
  User,
  Mail,
  Phone,
  MapPin,
  ShoppingBag,
  CreditCard,
  FileText,
  Package,
} from "lucide-react";

const OrderForm = ({
  formData,
  onChange,
  onSubmit,
  onCancel,
  dresses = [],
  submitLabel = "Create Order",
}) => {
  const selectedDress = dresses.find(
    (dress) => String(dress.id) === String(formData?.dressId)
  );

  const availableStock = Number(
    selectedDress?.quantity ?? selectedDress?.stock ?? 0
  );

  const handleChange = (event) => {
    const { name, value } = event.target;

    if (name === "dressId") {
      const dress = dresses.find(
        (item) => String(item.id) === String(value)
      );

      onChange?.({
        ...formData,
        dressId: value,
        dressName: dress?.name || "",
        price: dress?.price ?? "",
        quantity: 1,
      });
      return;
    }

    onChange?.({
      ...formData,
      [name]: value,
    });
  };

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6"
    >
      <div>
        <h2 className="text-lg font-semibold text-[var(--heading)]">
          Customer Information
        </h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Enter the customer's contact and delivery details.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <FormField label="Customer Name" name="customerName"
          value={formData?.customerName} onChange={handleChange}
          placeholder="Enter customer name" icon={User} required />

        <FormField label="Email Address" name="customerEmail" type="email"
          value={formData?.customerEmail} onChange={handleChange}
          placeholder="customer@example.com" icon={Mail} />

        <FormField label="Phone Number" name="customerPhone"
          value={formData?.customerPhone} onChange={handleChange}
          placeholder="Enter customer phone" icon={Phone} required />

        <FormField label="Shipping Address" name="shippingAddress"
          value={formData?.shippingAddress} onChange={handleChange}
          placeholder="Street, city, country" icon={MapPin} required />

        <div>
          <label htmlFor="dressId"
            className="mb-2 block text-sm font-medium text-[var(--heading)]">
            Select Dress
          </label>
          <div className="relative">
            <ShoppingBag size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" />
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
                const stock = Number(dress.quantity ?? dress.stock ?? 0);
                return (
                  <option key={dress.id} value={dress.id} disabled={stock <= 0}>
                    {dress.name} — {stock > 0 ? `${stock} in stock` : "Out of stock"}
                  </option>
                );
              })}
            </select>
          </div>
          {selectedDress && (
            <p className="mt-2 flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
              <Package size={14} />
              Available stock: <strong>{availableStock}</strong>
            </p>
          )}
        </div>

        <FormField label="Quantity" name="quantity" type="number"
          value={formData?.quantity ?? 1} onChange={handleChange}
          min="1" max={selectedDress ? String(availableStock) : undefined}
          icon={ShoppingBag} required />

        <FormField label="Unit Price ($)" name="price" type="number"
          value={formData?.price ?? ""} icon={CreditCard}
          min="0" step="0.01" readOnly />

        <div>
          <label className="mb-2 block text-sm font-medium text-[var(--heading)]">
            Payment Method
          </label>
          <select name="paymentMethod"
            value={formData?.paymentMethod || "Cash"}
            onChange={handleChange}
            className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--heading)] outline-none focus:border-[var(--primary)]">
            <option value="Cash">Cash</option>
            <option value="Bank Transfer">Bank Transfer</option>
            <option value="Card">Card</option>
            <option value="Online">Online</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-[var(--heading)]">
            Payment Status
          </label>
          <select name="paymentStatus"
            value={formData?.paymentStatus || "Pending"}
            onChange={handleChange}
            className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--heading)] outline-none focus:border-[var(--primary)]">
            <option value="Pending">Pending</option>
            <option value="Paid">Paid</option>
            <option value="Partial">Partial</option>
            <option value="Failed">Failed</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-[var(--heading)]">
            Order Status
          </label>
          <select name="orderStatus"
            value={formData?.orderStatus || "Pending"}
            onChange={handleChange}
            className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--heading)] outline-none focus:border-[var(--primary)]">
            <option value="Pending">Pending</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Processing">Processing</option>
            <option value="Shipped">Shipped</option>
            <option value="Delivered">Delivered</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>

      <div>
        <label className="mb-2 flex items-center gap-2 text-sm font-medium text-[var(--heading)]">
          <FileText size={17} />
          Order Notes
        </label>
        <textarea name="notes" value={formData?.notes || ""}
          onChange={handleChange} rows={4}
          placeholder="Add any special instructions..."
          className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] p-3 text-sm text-[var(--heading)] outline-none focus:border-[var(--primary)]" />
      </div>

      {selectedDress && (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-4">
          <div className="flex justify-between text-sm text-[var(--text-secondary)]">
            <span>Order subtotal</span>
            <strong className="text-[var(--heading)]">
              ${(Number(formData?.quantity || 0) * Number(formData?.price || 0)).toFixed(2)}
            </strong>
          </div>
        </div>
      )}

      <div className="flex flex-col-reverse gap-3 border-t border-[var(--border)] pt-5 sm:flex-row sm:justify-end">
        <button type="button" onClick={onCancel}
          className="rounded-xl border border-[var(--border)] px-5 py-2.5 text-sm font-medium text-[var(--heading)] transition hover:bg-[var(--background)]">
          Cancel
        </button>
        <button type="submit"
          className="rounded-xl bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]">
          {submitLabel}
        </button>
      </div>
    </form>
  );
};

const FormField = ({
  label, name, value, onChange, placeholder,
  type = "text", icon: Icon, required = false,
  min, max, step, readOnly = false,
}) => (
  <div>
    <label htmlFor={name}
      className="mb-2 block text-sm font-medium text-[var(--heading)]">
      {label}
    </label>
    <div className="relative">
      {Icon && (
        <Icon size={17}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" />
      )}
      <input id={name} name={name} type={type}
        value={value ?? ""} onChange={onChange}
        placeholder={placeholder} required={required}
        min={min} max={max} step={step} readOnly={readOnly}
        className={`h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] pr-3 text-sm text-[var(--heading)] outline-none focus:border-[var(--primary)] ${
          Icon ? "pl-10" : "pl-3"
        } ${readOnly ? "cursor-not-allowed opacity-80" : ""}`} />
    </div>
  </div>
);

export default OrderForm;
