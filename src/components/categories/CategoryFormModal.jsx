import { useEffect, useState } from "react";
import { X, ImagePlus } from "lucide-react";

export default function CategoryFormModal({ open, onClose, category }) {
  const [form, setForm] = useState({
    name: "",
    description: "",
    image: "",
    status: "Active",
  });

  useEffect(() => {
    setForm({
      name: category?.name || "",
      description: category?.description || "",
      image: category?.image || "",
      status: category?.status || "Active",
    });
  }, [category, open]);

  if (!open) return null;

  const update = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-lg rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl transition-colors duration-300">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[var(--heading)]">
              {category ? "Edit Category" : "Add New Category"}
            </h2>

            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Enter your category information.
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-[var(--text-secondary)] transition hover:bg-[var(--light-beige)]"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-5">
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

          <label className="block text-sm font-semibold text-[var(--heading)]">
            Category Image URL
            <div className="relative mt-2">
              <ImagePlus
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--primary)]"
              />

              <input
                name="image"
                value={form.image}
                onChange={update}
                placeholder="https://example.com/image.jpg"
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] py-3 pl-11 pr-4 font-normal text-[var(--heading)] outline-none transition-colors placeholder:text-[var(--text-secondary)] focus:border-[var(--primary)]"
              />
            </div>
          </label>

          {form.image && (
            <img
              src={form.image}
              alt="Category preview"
              className="h-28 w-28 rounded-xl border border-[var(--border)] object-cover"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          )}

          <label className="block text-sm font-semibold text-[var(--heading)]">
            Description
            <textarea
              name="description"
              value={form.description}
              onChange={update}
              rows="3"
              placeholder="Write category description..."
              className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 font-normal text-[var(--heading)] outline-none transition-colors placeholder:text-[var(--text-secondary)] focus:border-[var(--primary)]"
            />
          </label>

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
        </div>

        <div className="mt-7 flex justify-end gap-3 border-t border-[var(--border)] pt-5">
          <button
            onClick={onClose}
            className="rounded-xl border border-[var(--border)] px-5 py-3 text-sm font-semibold text-[var(--text-secondary)] transition hover:bg-[var(--light-beige)]"
          >
            Cancel
          </button>

          <button
            onClick={onClose}
            className="rounded-xl bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
          >
            {category ? "Update Category" : "Save Category"}
          </button>
        </div>
      </div>
    </div>
  );
}
