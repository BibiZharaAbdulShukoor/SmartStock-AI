import { useState } from "react";
import { ArrowLeft, Save } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { CATEGORIES, COLORS, SIZES } from "../../utils/dressUtils";

const emptyForm = {
  name: "",
  image: "",
  category: "Evening Dress",
  size: "M",
  color: "Beige",
  price: "",
  quantity: "",
  sku: "",
  description: "",
};

export default function DressForm({
  initialValues,
  onSave,
  submitLabel = "Save Dress",
}) {
  const [form, setForm] = useState({ ...emptyForm, ...initialValues });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const change = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const submit = (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.sku.trim()) {
      setError("Please enter the dress name and SKU.");
      return;
    }

    if (
      Number(form.price) < 0 ||
      Number(form.quantity) < 0 ||
      form.price === "" ||
      form.quantity === ""
    ) {
      setError("Price and quantity must be valid non-negative numbers.");
      return;
    }

    setError("");

    onSave({
      ...form,
      name: form.name.trim(),
      sku: form.sku.trim(),
      price: Number(form.price),
      quantity: Number(form.quantity),
      image: form.image.trim(),
    });
  };

  const fieldClass =
    "mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--heading)] outline-none transition duration-300 placeholder:text-[var(--text-secondary)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/15";

  const labelClass = "text-sm font-semibold text-[var(--heading)]";

  return (
    <form
      onSubmit={submit}
      className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm transition-colors duration-300 sm:p-7"
    >
      {/* Form Header */}
      <div className="mb-6 flex items-center justify-between border-b border-[var(--border)] pb-4">
        <div>
          <h2 className="text-xl font-semibold text-[var(--heading)]">
            Dress Information
          </h2>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Enter the details of your dress below.
          </p>
        </div>

        <Link
          to="/admin/dresses"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--primary)] transition-colors hover:text-[var(--primary-hover)]"
        >
          <ArrowLeft size={17} />
          Back
        </Link>
      </div>

      {/* Error Message */}
      {error && (
        <p className="mb-5 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300">
          {error}
        </p>
      )}

      {/* Form Fields */}
      <div className="grid gap-5 md:grid-cols-2">
        <label className={labelClass}>
          Dress Name *
          <input
            name="name"
            value={form.name}
            onChange={change}
            placeholder="e.g. Royal Evening Gown"
            className={fieldClass}
            required
          />
        </label>

        <label className={labelClass}>
          SKU / Product Code *
          <input
            name="sku"
            value={form.sku}
            onChange={change}
            placeholder="e.g. DRS-007"
            className={fieldClass}
            required
          />
        </label>

        <label className={labelClass}>
          Category
          <select
            name="category"
            value={form.category}
            onChange={change}
            className={fieldClass}
          >
            {CATEGORIES.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>

        <label className={labelClass}>
          Size
          <select
            name="size"
            value={form.size}
            onChange={change}
            className={fieldClass}
          >
            {SIZES.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>

        <label className={labelClass}>
          Color
          <select
            name="color"
            value={form.color}
            onChange={change}
            className={fieldClass}
          >
            {COLORS.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>

        <label className={labelClass}>
          Price ($)
          <input
            type="number"
            min="0"
            step="0.01"
            name="price"
            value={form.price}
            onChange={change}
            placeholder="180"
            className={fieldClass}
            required
          />
        </label>

        <label className={labelClass}>
          Quantity
          <input
            type="number"
            min="0"
            step="1"
            name="quantity"
            value={form.quantity}
            onChange={change}
            placeholder="10"
            className={fieldClass}
            required
          />
        </label>

        <label className={labelClass}>
          Dress Image URL
          <input
            name="image"
            value={form.image}
            onChange={change}
            placeholder="https://example.com/dress.jpg"
            className={fieldClass}
          />
        </label>

        <label className={`${labelClass} md:col-span-2`}>
          Description
          <textarea
            name="description"
            value={form.description}
            onChange={change}
            rows="4"
            placeholder="Write a short description..."
            className={fieldClass}
          />
        </label>
      </div>

      {/* Image Preview */}
      {form.image && (
        <div className="mt-5">
          <p className={labelClass}>Image Preview</p>

          <img
            src={form.image}
            alt="Dress preview"
            className="mt-2 h-40 w-32 rounded-xl border border-[var(--border)] object-cover"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>
      )}

      {/* Form Actions */}
      <div className="mt-7 flex flex-wrap justify-end gap-3 border-t border-[var(--border)] pt-5">
        <button
          type="button"
          onClick={() => navigate("/admin/dresses")}
          className="rounded-xl border border-[var(--border)] px-5 py-3 text-sm font-semibold text-[var(--heading)] transition-colors hover:bg-[var(--light-beige)]"
        >
          Cancel
        </button>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--primary-hover)]"
        >
          <Save size={17} />
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
