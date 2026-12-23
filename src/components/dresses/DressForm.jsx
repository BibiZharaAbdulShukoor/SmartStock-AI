import { useState } from "react";
import { ArrowLeft, Save, Shirt, Package, Tag } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { CATEGORIES, COLORS, SIZES } from "../../utils/dressUtils";

const DRESS_NAMES = [
  "Royal Evening Gown",
  "Elegant Party Dress",
  "Classic Bridal Gown",
  "Lavender Dream Dress",
  "Golden Party Dress",
  "Luxury Engagement Dress",
  "Princess Ball Gown",
  "Floral Summer Dress",
  "Elegant Prom Dress",
  "Classic A-Line Dress",
];

const emptyForm = {
  name: "",
  category: "Evening Dress",
  size: "M",
  color: "Beige",
  price: "",
  quantity: "",
  sku: "",
  description: "",
};

const panel =
  "rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow)]";

const fieldClass =
  "mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--heading)] outline-none transition duration-300 placeholder:text-[var(--text-secondary)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/15";

const labelClass = "text-sm font-semibold text-[var(--heading)]";

const buttonPrimary =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--primary-hover)] disabled:cursor-not-allowed disabled:opacity-60";

const buttonSecondary =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--heading)] transition hover:bg-[var(--light-beige)]";

export default function DressForm({
  initialValues,
  onSave,
  submitLabel = "Save Dress",
  backPath = "/admin/dresses",
}) {
  const [form, setForm] = useState(() => ({
    ...emptyForm,
    ...initialValues,
    price: initialValues?.price ?? "",
    quantity: initialValues?.quantity ?? "",
  }));

  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();

  const change = (event) => {
    const { name, value } = event.target;

    setError("");

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const submit = async (event) => {
    event.preventDefault();

    if (saving) return;

    const name = form.name.trim();
    const price = Number(form.price);
    const quantity = Number(form.quantity);

    if (!name) {
      setError("Please enter the dress name.");
      return;
    }

    if (!Number.isFinite(price) || price <= 0) {
      setError("Price must be greater than zero.");
      return;
    }

    if (form.quantity === "" || !Number.isInteger(quantity) || quantity < 0) {
      setError("Quantity must be a whole number and cannot be negative.");
      return;
    }

    if (!form.category || !form.size || !form.color) {
      setError("Please complete the dress category, size and color.");
      return;
    }

    const sku = form.sku.trim() || `DRS-${Date.now().toString().slice(-6)}`;

    const values = {
      ...form,
      name,
      sku,
      price,
      quantity,
    };

    setError("");
    setSaving(true);

    try {
      await onSave(values);
      navigate(backPath);
    } catch (err) {
      console.error("Dress save error:", err);
      setError(err.message || "Unable to save dress. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={submit}
      className={`${panel} mx-auto max-w-5xl p-5 transition-colors duration-300 sm:p-7 lg:p-8`}
    >
      {/* Header */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">
            SmartStock AI / Dresses
          </p>

          <h2 className="mt-2 font-serif text-2xl font-bold text-[var(--heading)] sm:text-3xl">
            Dress Information
          </h2>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Add the details of your boutique collection.
          </p>
        </div>

        <Link to={backPath} className={buttonSecondary}>
          <ArrowLeft size={16} />
          Back
        </Link>
      </div>

      {/* Error */}
      {error && (
        <div
          role="alert"
          className="mb-5 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300"
        >
          {error}
        </div>
      )}

      {/* Basic Information */}
      <div className="mb-7">
        <h3 className="mb-4 flex items-center gap-2 font-semibold text-[var(--heading)]">
          <Shirt size={18} className="text-[var(--primary)]" />
          Basic Information
        </h3>

        <div className="grid gap-5 md:grid-cols-2">
          <label className={labelClass}>
            Dress Name *
            <input
              list="dress-name-suggestions"
              name="name"
              value={form.name}
              onChange={change}
              placeholder="Select or enter a dress name"
              maxLength={100}
              className={fieldClass}
              required
            />
            <datalist id="dress-name-suggestions">
              {DRESS_NAMES.map((name) => (
                <option key={name} value={name} />
              ))}
            </datalist>
            <span className="mt-1 block text-xs font-normal text-[var(--text-secondary)]">
              Choose a suggested name or enter your own.
            </span>
          </label>

          <label className={labelClass}>
            SKU / Product Code
            <input
              name="sku"
              value={form.sku}
              onChange={change}
              placeholder="Auto-generated if left empty"
              maxLength={40}
              className={fieldClass}
            />
            <span className="mt-1 block text-xs font-normal text-[var(--text-secondary)]">
              A unique product code for inventory tracking.
            </span>
          </label>

          <label className={labelClass}>
            Category *
            <select
              name="category"
              value={form.category}
              onChange={change}
              className={fieldClass}
              required
            >
              {CATEGORIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className={labelClass}>
            Size *
            <select
              name="size"
              value={form.size}
              onChange={change}
              className={fieldClass}
              required
            >
              {SIZES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className={labelClass}>
            Color *
            <select
              name="color"
              value={form.color}
              onChange={change}
              className={fieldClass}
              required
            >
              {COLORS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {/* Pricing and Stock */}
      <div className="border-t border-[var(--border)] pt-6">
        <h3 className="mb-4 flex items-center gap-2 font-semibold text-[var(--heading)]">
          <Package size={18} className="text-[var(--primary)]" />
          Pricing & Inventory
        </h3>

        <div className="grid gap-5 md:grid-cols-2">
          <label className={labelClass}>
            Selling Price ($) *
            <input
              type="number"
              min="0.01"
              step="0.01"
              name="price"
              value={form.price}
              onChange={change}
              placeholder="e.g. 180"
              className={fieldClass}
              required
            />
          </label>

          <label className={labelClass}>
            Available Quantity *
            <input
              type="number"
              min="0"
              step="1"
              name="quantity"
              value={form.quantity}
              onChange={change}
              placeholder="e.g. 10"
              className={fieldClass}
              required
            />
          </label>
        </div>

        {form.quantity !== "" &&
          Number.isInteger(Number(form.quantity)) &&
          Number(form.quantity) >= 0 && (
            <div className="mt-4 flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--background)] p-4">
              <Tag size={20} className="text-[var(--primary)]" />

              <div>
                <p className="text-sm font-semibold text-[var(--heading)]">
                  Stock Status
                </p>

                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  {Number(form.quantity) === 0
                    ? "Out of Stock"
                    : Number(form.quantity) <= 5
                      ? "Low Stock"
                      : "In Stock"}
                </p>
              </div>
            </div>
          )}
      </div>

      {/* Description */}
      <div className="mt-7 border-t border-[var(--border)] pt-6">
        <label className={labelClass}>
          Description
          <textarea
            name="description"
            value={form.description}
            onChange={change}
            rows={4}
            maxLength={1000}
            placeholder="Write a short description about this dress..."
            className={fieldClass + " resize-none"}
          />
        </label>
      </div>

      {/* Actions */}
      <div className="mt-7 flex flex-wrap justify-end gap-3 border-t border-[var(--border)] pt-5">
        <button
          type="button"
          onClick={() => navigate(backPath)}
          className={buttonSecondary}
        >
          Cancel
        </button>

        <button type="submit" disabled={saving} className={buttonPrimary}>
          <Save size={17} />
          {saving ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
}

