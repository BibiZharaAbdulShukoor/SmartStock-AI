import {
  Save,
  X,
  MapPin,
  FileText,
  Truck,
  Package,
} from "lucide-react";

// Form for editing an existing customer order.
const EditOrderForm = ({
  formData,
  onChange,
  onSubmit,
  onCancel,
}) => {
  const handleChange = (event) => {
    const { name, value } = event.target;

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
          Edit Order Information
        </h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Update the order status, shipping information, and notes.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* Order status */}
        <FormField
          label="Order Status"
          name="orderStatus"
          value={formData?.orderStatus || "Pending"}
          onChange={handleChange}
          icon={Package}
          options={[
            "Pending",
            "Confirmed",
            "Processing",
            "Shipped",
            "Delivered",
            "Completed",
            "Cancelled",
            "Returned",
          ]}
        />

        {/* Payment status */}
        <FormField
          label="Payment Status"
          name="paymentStatus"
          value={formData?.paymentStatus || "Pending"}
          onChange={handleChange}
          options={[
            "Pending",
            "Paid",
            "Partial",
            "Failed",
            "Refunded",
          ]}
        />

        {/* Shipping method */}
        <FormField
          label="Shipping Method"
          name="shippingMethod"
          value={formData?.shippingMethod || ""}
          onChange={handleChange}
          icon={Truck}
          placeholder="e.g. Standard Delivery"
        />

        {/* Tracking number */}
        <FormField
          label="Tracking Number"
          name="trackingNumber"
          value={formData?.trackingNumber || ""}
          onChange={handleChange}
          placeholder="Enter tracking number"
        />

        {/* Shipping address */}
        <div className="md:col-span-2">
          <label
            htmlFor="shippingAddress"
            className="mb-2 flex items-center gap-2 text-sm font-medium text-[var(--heading)]"
          >
            <MapPin size={17} />
            Shipping Address
          </label>

          <textarea
            id="shippingAddress"
            name="shippingAddress"
            value={formData?.shippingAddress || ""}
            onChange={handleChange}
            rows={3}
            placeholder="Enter complete shipping address"
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] p-3 text-sm text-[var(--heading)] outline-none focus:border-[var(--primary)]"
          />
        </div>

        {/* Order notes */}
        <div className="md:col-span-2">
          <label
            htmlFor="notes"
            className="mb-2 flex items-center gap-2 text-sm font-medium text-[var(--heading)]"
          >
            <FileText size={17} />
            Order Notes
          </label>

          <textarea
            id="notes"
            name="notes"
            value={formData?.notes || ""}
            onChange={handleChange}
            rows={4}
            placeholder="Add order notes or special instructions"
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] p-3 text-sm text-[var(--heading)] outline-none focus:border-[var(--primary)]"
          />
        </div>
      </div>

      {/* Form actions */}
      <div className="flex flex-col-reverse gap-3 border-t border-[var(--border)] pt-5 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] px-5 py-2.5 text-sm font-medium text-[var(--heading)] transition hover:bg-[var(--background)]"
        >
          <X size={17} />
          Cancel
        </button>

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
        >
          <Save size={17} />
          Save Changes
        </button>
      </div>
    </form>
  );
};

// Reusable input or select field.
const FormField = ({
  label,
  name,
  value,
  onChange,
  options,
  icon: Icon,
  placeholder,
}) => (
  <div>
    <label
      htmlFor={name}
      className="mb-2 flex items-center gap-2 text-sm font-medium text-[var(--heading)]"
    >
      {Icon && <Icon size={17} />}
      {label}
    </label>

    {options ? (
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--heading)] outline-none focus:border-[var(--primary)]"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    ) : (
      <input
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--heading)] outline-none focus:border-[var(--primary)]"
      />
    )}
  </div>
);

export default EditOrderForm;

