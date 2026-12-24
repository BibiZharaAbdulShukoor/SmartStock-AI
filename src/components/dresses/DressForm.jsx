import { useEffect, useState } from "react";
import { ArrowLeft, Save, Shirt, Package, Tag, Check } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { COLORS, SIZES } from "../../utils/dressUtils";
import initialDresses from "../../data/initialDresses";
import categoriesData from "../../data/categoriesData";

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

const STORAGE_KEY = "smartstock_dresses";
const CATEGORIES_KEY = "smartstock_categories";

/* =========================================
   GET CATEGORY NAMES
========================================= */

const getCategoryNames = () => {
  try {
    const saved = localStorage.getItem(CATEGORIES_KEY);

    const categories = saved !== null ? JSON.parse(saved) : categoriesData;

    if (!Array.isArray(categories)) {
      return [];
    }

    return [
      ...new Set(
        categories
          .filter((category) => category.status !== "Inactive")
          .map((category) => category.name?.trim())
          .filter(Boolean),
      ),
    ];
  } catch (error) {
    console.error("Unable to load categories:", error);

    return categoriesData
      .filter((category) => category.status !== "Inactive")
      .map((category) => category.name?.trim())
      .filter(Boolean);
  }
};

/* =========================================
   EMPTY FORM
========================================= */

const emptyForm = {
  name: "",
  category: "",
  size: "M",
  sizes: ["M"],
  color: "Beige",
  colors: ["Beige"],
  price: "",
  quantity: 0,
  sku: "",
  description: "",
  variants: [
    {
      color: "Beige",
      size: "M",
      quantity: 0,
    },
  ],
};

/* =========================================
   STYLES
========================================= */

const panel =
  "rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow)]";

const fieldClass =
  "mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--heading)] outline-none transition duration-300 placeholder:text-[var(--text-secondary)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/15";

const labelClass = "text-sm font-semibold text-[var(--heading)]";

const buttonPrimary =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--primary-hover)] disabled:cursor-not-allowed disabled:opacity-60";

const buttonSecondary =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--heading)] transition hover:bg-[var(--light-beige)]";

/* =========================================
   GET EXISTING DRESSES
========================================= */

const getExistingDresses = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    const storedDresses = saved ? JSON.parse(saved) : [];

    const allDresses = [
      ...initialDresses,
      ...(Array.isArray(storedDresses) ? storedDresses : []),
    ];

    const uniqueDresses = new Map();

    allDresses.forEach((dress) => {
      if (dress?.id) {
        uniqueDresses.set(String(dress.id), dress);
      }
    });

    return Array.from(uniqueDresses.values());
  } catch (error) {
    console.error("Unable to read existing dresses:", error);
    return initialDresses;
  }
};

/* =========================================
   GENERATE SKU
========================================= */

const generateDressSku = () => {
  const dresses = getExistingDresses();

  let highestNumber = 0;

  dresses.forEach((dress) => {
    const match = String(dress.sku || "").match(/^DRS-(\d+)$/i);

    if (match) {
      highestNumber = Math.max(highestNumber, Number(match[1]));
    }
  });

  return `DRS-${String(highestNumber + 1).padStart(3, "0")}`;
};

/* =========================================
   NORMALIZE VARIANTS
========================================= */

const createVariants = (colors, sizes, oldVariants = [], oldQuantity = 0) => {
  const validColors = [...new Set(colors)];
  const validSizes = [...new Set(sizes)];

  const existingMap = new Map();

  oldVariants.forEach((variant) => {
    const key = `${variant.color}__${variant.size}`;

    existingMap.set(key, Math.max(0, Number(variant.quantity) || 0));
  });

  const hasOldVariants = oldVariants.length > 0;

  let legacyQuantityAssigned = false;

  return validColors.flatMap((color) =>
    validSizes.map((size) => {
      const key = `${color}__${size}`;

      let quantity = existingMap.get(key) ?? 0;

      if (
        !hasOldVariants &&
        !legacyQuantityAssigned &&
        Number(oldQuantity) > 0
      ) {
        quantity = Number(oldQuantity);
        legacyQuantityAssigned = true;
      }

      return {
        color,
        size,
        quantity,
      };
    }),
  );
};

/* =========================================
   INITIAL FORM
========================================= */

const getInitialForm = (initialValues, availableCategories = []) => {
  const sizes = Array.isArray(initialValues?.sizes)
    ? [...new Set(initialValues.sizes)]
    : initialValues?.size
      ? [initialValues.size]
      : ["M"];

  const colors = Array.isArray(initialValues?.colors)
    ? [...new Set(initialValues.colors)]
    : initialValues?.color
      ? [initialValues.color]
      : ["Beige"];

  const oldVariants = Array.isArray(initialValues?.variants)
    ? initialValues.variants
    : [];

  const variants = createVariants(
    colors,
    sizes,
    oldVariants,
    initialValues?.quantity ?? 0,
  );

  const totalQuantity = variants.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const category =
    initialValues?.category &&
    availableCategories.includes(initialValues.category)
      ? initialValues.category
      : availableCategories[0] || "";

  return {
    ...emptyForm,
    ...initialValues,

    category,

    sizes,
    size: sizes[0] || "",

    colors,
    color: colors[0] || "",

    variants,
    quantity: totalQuantity,

    price: initialValues?.price ?? "",
    sku: initialValues?.sku || "",
  };
};

/* =========================================
   MAIN COMPONENT
========================================= */

export default function DressForm({
  initialValues,
  onSave,
  submitLabel = "Save Dress",
  backPath = "/admin/dresses",
}) {
  const [categories, setCategories] = useState(getCategoryNames);

  const [form, setForm] = useState(() =>
    getInitialForm(initialValues, getCategoryNames()),
  );

  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();

  /* =========================================
     UPDATE CATEGORY LIST
  ========================================= */

  useEffect(() => {
    const updateCategories = () => {
      setCategories(getCategoryNames());
    };

    window.addEventListener("storage", updateCategories);
    window.addEventListener("focus", updateCategories);
    window.addEventListener("smartstock:data-updated", updateCategories);

    return () => {
      window.removeEventListener("storage", updateCategories);
      window.removeEventListener("focus", updateCategories);
      window.removeEventListener("smartstock:data-updated", updateCategories);
    };
  }, []);

  /* =========================================
     KEEP SELECTED CATEGORY VALID
  ========================================= */

  useEffect(() => {
    setForm((current) => {
      if (categories.includes(current.category)) {
        return current;
      }

      return {
        ...current,
        category: categories[0] || "",
      };
    });
  }, [categories]);

  /* =========================================
     UPDATE TOTAL QUANTITY
  ========================================= */

  const updateVariants = (colors, sizes, currentVariants) => {
    const variants = createVariants(colors, sizes, currentVariants);

    const quantity = variants.reduce((total, item) => total + item.quantity, 0);

    return {
      variants,
      quantity,
    };
  };

  /* =========================================
     NORMAL INPUT CHANGES
  ========================================= */

  const change = (event) => {
    const { name, value } = event.target;

    setError("");

    setForm((current) => {
      const updated = {
        ...current,
        [name]: value,
      };

      if (name === "name" && !initialValues?.sku) {
        updated.sku = value.trim() ? generateDressSku() : "";
      }

      return updated;
    });
  };

  /* =========================================
     TOGGLE SIZE
  ========================================= */

  const toggleSize = (size) => {
    setError("");

    setForm((current) => {
      const exists = current.sizes.includes(size);

      const sizes = exists
        ? current.sizes.filter((item) => item !== size)
        : [...current.sizes, size];

      const result = updateVariants(current.colors, sizes, current.variants);

      return {
        ...current,
        sizes,
        size: sizes[0] || "",
        ...result,
      };
    });
  };

  /* =========================================
     TOGGLE COLOR
  ========================================= */

  const toggleColor = (color) => {
    setError("");

    setForm((current) => {
      const exists = current.colors.includes(color);

      const colors = exists
        ? current.colors.filter((item) => item !== color)
        : [...current.colors, color];

      const result = updateVariants(colors, current.sizes, current.variants);

      return {
        ...current,
        colors,
        color: colors[0] || "",
        ...result,
      };
    });
  };

  /* =========================================
     UPDATE VARIANT QUANTITY
  ========================================= */

  const changeVariantQuantity = (color, size, value) => {
    setError("");

    if (value !== "" && !/^\d+$/.test(value)) {
      return;
    }

    setForm((current) => {
      const variants = current.variants.map((variant) => {
        if (variant.color === color && variant.size === size) {
          return {
            ...variant,
            quantity: value === "" ? 0 : Number(value),
          };
        }

        return variant;
      });

      const quantity = variants.reduce(
        (total, item) => total + item.quantity,
        0,
      );

      return {
        ...current,
        variants,
        quantity,
      };
    });
  };

  /* =========================================
     STOCK STATUS
  ========================================= */

  const getStockStatus = (quantity) => {
    if (quantity === 0) return "Out of Stock";
    if (quantity <= 5) return "Low Stock";
    return "In Stock";
  };

  /* =========================================
     SUBMIT FORM
  ========================================= */

  const submit = async (event) => {
    event.preventDefault();

    if (saving) return;

    const name = form.name.trim();
    const price = Number(form.price);

    if (!name) {
      setError("Please enter the dress name.");
      return;
    }

    if (!Number.isFinite(price) || price <= 0) {
      setError("Price must be greater than zero.");
      return;
    }

    if (!form.category || !categories.includes(form.category)) {
      setError("Please select a valid dress category.");
      return;
    }

    if (!form.sizes.length) {
      setError("Please select at least one dress size.");
      return;
    }

    if (!form.colors.length) {
      setError("Please select at least one dress color.");
      return;
    }

    if (!form.variants.length) {
      setError("Please add at least one inventory variant.");
      return;
    }

    const invalidVariant = form.variants.some(
      (item) =>
        !Number.isInteger(Number(item.quantity)) || Number(item.quantity) < 0,
    );

    if (invalidVariant) {
      setError("Every variant quantity must be a valid non-negative number.");
      return;
    }

    const sku = initialValues?.sku || generateDressSku();

    const sizes = [...new Set(form.sizes)];
    const colors = [...new Set(form.colors)];

    const variants = form.variants.map((item) => ({
      color: item.color,
      size: item.size,
      quantity: Number(item.quantity),
    }));

    const quantity = variants.reduce((total, item) => total + item.quantity, 0);

    const values = {
      ...form,

      name,
      sku,

      sizes,
      colors,

      size: sizes[0] || "",
      color: colors[0] || "",

      variants,
      quantity,

      price,
      description: form.description.trim(),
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

  /* =========================================
     RENDER
  ========================================= */

  return (
    <form
      onSubmit={submit}
      className={`${panel} mx-auto max-w-5xl p-5 transition-colors duration-300 sm:p-7 lg:p-8`}
    >
      {/* HEADER */}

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

      {/* ERROR */}

      {error && (
        <div
          role="alert"
          className="mb-5 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300"
        >
          {error}
        </div>
      )}

      {/* BASIC INFORMATION */}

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
              readOnly
              placeholder="Automatically generated"
              className={`${fieldClass} cursor-not-allowed opacity-80`}
            />
          </label>

          {/* DYNAMIC CATEGORY DROPDOWN */}

          <label className={labelClass}>
            Category *
            <select
              name="category"
              value={form.category}
              onChange={change}
              className={fieldClass}
              required
              disabled={categories.length === 0}
            >
              <option value="">
                {categories.length > 0
                  ? "Select a category"
                  : "No active categories available"}
              </option>

              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {/* SIZES */}

      <div className="mb-7 border-t border-[var(--border)] pt-6">
        <h3 className="font-semibold text-[var(--heading)]">
          Available Sizes *
        </h3>

        <p className="mt-1 mb-4 text-xs text-[var(--text-secondary)]">
          Select all available sizes.
        </p>

        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
          {SIZES.map((size) => {
            const selected = form.sizes.includes(size);

            return (
              <button
                key={size}
                type="button"
                onClick={() => toggleSize(size)}
                aria-pressed={selected}
                className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                  selected
                    ? "border-[var(--primary)] bg-[var(--primary)] text-white shadow-sm"
                    : "border-[var(--border)] bg-[var(--background)] text-[var(--heading)] hover:border-[var(--primary)]"
                }`}
              >
                {selected && <Check size={15} />}
                {size}
              </button>
            );
          })}
        </div>

        <p className="mt-3 text-xs text-[var(--text-secondary)]">
          Selected sizes: {form.sizes.join(", ") || "None"}
        </p>
      </div>

      {/* COLORS */}

      <div className="mb-7 border-t border-[var(--border)] pt-6">
        <h3 className="font-semibold text-[var(--heading)]">
          Available Colors *
        </h3>

        <p className="mt-1 mb-4 text-xs text-[var(--text-secondary)]">
          Select all available colors.
        </p>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {COLORS.map((color) => {
            const selected = form.colors.includes(color);

            return (
              <button
                key={color}
                type="button"
                onClick={() => toggleColor(color)}
                aria-pressed={selected}
                className={`flex items-center justify-between gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition ${
                  selected
                    ? "border-[var(--primary)] bg-[var(--light-beige)] text-[var(--primary)]"
                    : "border-[var(--border)] bg-[var(--background)] text-[var(--heading)] hover:border-[var(--primary)]"
                }`}
              >
                <span>{color}</span>

                {selected && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--primary)] text-white">
                    <Check size={13} />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <p className="mt-3 text-xs text-[var(--text-secondary)]">
          Selected colors: {form.colors.join(", ") || "None"}
        </p>
      </div>

      {/* VARIANT INVENTORY */}

      <div className="border-t border-[var(--border)] pt-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="flex items-center gap-2 font-semibold text-[var(--heading)]">
              <Package size={19} className="text-[var(--primary)]" />
              Color & Size Inventory
            </h3>

            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Enter the available quantity for every color and size.
            </p>
          </div>

          <span className="rounded-xl bg-[var(--light-beige)] px-4 py-2 text-sm font-semibold text-[var(--primary)]">
            {form.variants.length} Variants
          </span>
        </div>

        {form.variants.length > 0 ? (
          <div className="overflow-hidden rounded-2xl border border-[var(--border)]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[500px] text-left">
                <thead className="bg-[var(--light-beige)]">
                  <tr>
                    <th className="px-5 py-4 text-xs font-semibold text-[var(--heading)]">
                      Color
                    </th>

                    <th className="px-5 py-4 text-xs font-semibold text-[var(--heading)]">
                      Size
                    </th>

                    <th className="px-5 py-4 text-xs font-semibold text-[var(--heading)]">
                      Available Quantity
                    </th>

                    <th className="px-5 py-4 text-xs font-semibold text-[var(--heading)]">
                      Status
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {form.variants.map((variant) => (
                    <tr
                      key={`${variant.color}-${variant.size}`}
                      className="border-t border-[var(--border)]"
                    >
                      <td className="px-5 py-4">
                        <span className="font-semibold text-sm text-[var(--heading)]">
                          {variant.color}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span className="rounded-lg bg-[var(--light-beige)] px-3 py-1.5 text-sm font-semibold text-[var(--primary)]">
                          {variant.size}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <input
                          type="number"
                          min="0"
                          step="1"
                          inputMode="numeric"
                          value={variant.quantity}
                          onChange={(e) =>
                            changeVariantQuantity(
                              variant.color,
                              variant.size,
                              e.target.value,
                            )
                          }
                          className="w-28 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm font-semibold text-[var(--heading)] outline-none focus:border-[var(--primary)]"
                          aria-label={`${variant.color} ${variant.size} quantity`}
                        />
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
                            variant.quantity === 0
                              ? "bg-red-100 text-red-700"
                              : variant.quantity <= 5
                                ? "bg-amber-100 text-amber-700"
                                : "bg-green-100 text-green-700"
                          }`}
                        >
                          {getStockStatus(variant.quantity)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-[var(--border)] p-8 text-center">
            <p className="text-sm text-[var(--text-secondary)]">
              Select at least one color and one size to create inventory
              variants.
            </p>
          </div>
        )}

        {/* TOTAL QUANTITY */}

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-5">
            <p className="text-xs text-[var(--text-secondary)]">
              Total Available Quantity
            </p>

            <p className="mt-2 text-3xl font-bold text-[var(--primary)]">
              {form.quantity}
            </p>

            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Total stock across all variants
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-5">
            <p className="text-xs text-[var(--text-secondary)]">
              Overall Stock Status
            </p>

            <p className="mt-2 text-xl font-bold text-[var(--heading)]">
              {getStockStatus(form.quantity)}
            </p>

            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Automatically calculated from total inventory
            </p>
          </div>
        </div>
      </div>

      {/* PRICING */}

      <div className="mt-7 border-t border-[var(--border)] pt-6">
        <h3 className="mb-4 flex items-center gap-2 font-semibold text-[var(--heading)]">
          <Tag size={18} className="text-[var(--primary)]" />
          Pricing
        </h3>

        <label className={`${labelClass} block max-w-md`}>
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
      </div>

      {/* DESCRIPTION */}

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
            className={`${fieldClass} resize-none`}
          />
        </label>
      </div>

      {/* ACTIONS */}

      <div className="mt-7 flex flex-wrap justify-end gap-3 border-t border-[var(--border)] pt-5">
        <button
          type="button"
          onClick={() => navigate(backPath)}
          className={buttonSecondary}
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={saving || categories.length === 0}
          className={buttonPrimary}
        >
          <Save size={17} />
          {saving ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
}
