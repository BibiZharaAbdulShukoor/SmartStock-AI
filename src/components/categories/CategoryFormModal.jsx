import { useEffect, useState } from "react";
import { X, Tags, Package, DollarSign, FileText } from "lucide-react";

const emptyForm = {
  name: "",
  description: "",
  totalDresses: "",
  totalValue: "",
  status: "Active",
};

export default function CategoryFormModal({ open, onClose, category, onSave }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setForm({
        name: category?.name || "",
        description: category?.description || "",
        totalDresses: category?.totalDresses ?? "",
        totalValue: category?.totalValue ?? "",
        status: category?.status || "Active",
      });

      setError("");
    }
  }, [category, open]);

  if (!open) return null;

  const update = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const getInitials = (name) =>
    name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 3)
      .map((word) => word[0])
      .join("")
      .toUpperCase();

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = form.name.trim();

    if (!name) {
      setError("Please enter a category name.");
      return;
    }

    if (
      form.totalDresses === "" ||
      Number(form.totalDresses) < 0 ||
      !Number.isFinite(Number(form.totalDresses))
    ) {
      setError("Please enter a valid number of dresses.");
      return;
    }

    if (
      form.totalValue === "" ||
      Number(form.totalValue) < 0 ||
      !Number.isFinite(Number(form.totalValue))
    ) {
      setError("Please enter a valid total value.");
      return;
    }

    onSave({
      name,
      description: form.description.trim(),
      totalDresses: Number(form.totalDresses),
      totalValue: Number(form.totalValue),
      status: form.status,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="my-auto w-full max-w-lg rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl transition-colors duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        <form onSubmit={handleSubmit}>
          {/* Header */}
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[var(--heading)]">
                {category ? "Edit Category" : "Add New Category"}
              </h2>

              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Enter all category information.
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-2 text-[var(--text-secondary)] transition hover:bg-[var(--light-beige)]"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>
          </div>

          <div className="space-y-5">
            {/* Initial Preview */}
            <div className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--light-beige)] p-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[var(--primary)] text-lg font-bold text-white">
                {form.name.trim() ? getInitials(form.name) : <Tags size={22} />}
              </div>

              <div>
                <p className="text-sm font-semibold text-[var(--heading)]">
                  Category Initials
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  Automatically generated from category name.
                </p>
              </div>
            </div>

            {/* Category Name */}
            <label className="block text-sm font-semibold text-[var(--heading)]">
              Category Name
              <input
                name="name"
                value={form.name}
                onChange={update}
                placeholder="Enter category name"
                className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 font-normal text-[var(--heading)] outline-none transition-colors placeholder:text-[var(--text-secondary)] focus:border-[var(--primary)]"
              />
            </label>

            {/* Description */}
            <label className="block text-sm font-semibold text-[var(--heading)]">
              Description
              <div className="relative mt-2">
                <FileText
                  size={18}
                  className="absolute left-4 top-4 text-[var(--primary)]"
                />

                <textarea
                  name="description"
                  value={form.description}
                  onChange={update}
                  rows="3"
                  placeholder="Write category description..."
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] py-3 pl-11 pr-4 font-normal text-[var(--heading)] outline-none transition-colors placeholder:text-[var(--text-secondary)] focus:border-[var(--primary)]"
                />
              </div>
            </label>

            {/* Total Dresses and Total Value */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block text-sm font-semibold text-[var(--heading)]">
                Total Dresses
                <div className="relative mt-2">
                  <Package
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--primary)]"
                  />

                  <input
                    type="number"
                    name="totalDresses"
                    min="0"
                    step="1"
                    value={form.totalDresses}
                    onChange={update}
                    placeholder="e.g. 120"
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] py-3 pl-11 pr-3 font-normal text-[var(--heading)] outline-none transition-colors placeholder:text-[var(--text-secondary)] focus:border-[var(--primary)]"
                  />
                </div>
              </label>

              <label className="block text-sm font-semibold text-[var(--heading)]">
                Total Value ($)
                <div className="relative mt-2">
                  <DollarSign
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--primary)]"
                  />

                  <input
                    type="number"
                    name="totalValue"
                    min="0"
                    step="0.01"
                    value={form.totalValue}
                    onChange={update}
                    placeholder="e.g. 5000"
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] py-3 pl-11 pr-3 font-normal text-[var(--heading)] outline-none transition-colors placeholder:text-[var(--text-secondary)] focus:border-[var(--primary)]"
                  />
                </div>
              </label>
            </div>

            {/* Status */}
            <label className="block text-sm font-semibold text-[var(--heading)]">
              Status
              <select
                name="status"
                value={form.status}
                onChange={update}
                className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 font-normal text-[var(--heading)] outline-none transition-colors focus:border-[var(--primary)]"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </label>

            {/* Error */}
            {error && (
              <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
                {error}
              </p>
            )}
          </div>

          {/* Buttons */}
          <div className="mt-7 flex justify-end gap-3 border-t border-[var(--border)] pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[var(--border)] px-5 py-3 text-sm font-semibold text-[var(--text-secondary)] transition hover:bg-[var(--light-beige)]"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-xl bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
            >
              {category ? "Update Category" : "Save Category"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
