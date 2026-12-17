import { X, Tags, Package, DollarSign, FileText, Hash } from "lucide-react";

const getInitials = (name) => {
  if (!name) return "?";

  return name
    .trim()
    .split(/\s+/)
    .slice(0, 3)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
};

const getAvatarColor = (name) => {
  const colors = [
    "bg-[#a88d72]",
    "bg-[#81778f]",
    "bg-[#a5a49c]",
    "bg-[#293b45]",
    "bg-[#9b8b78]",
    "bg-[#748578]",
    "bg-[#9b8490]",
  ];

  const value = (name || "")
    .split("")
    .reduce((total, char) => total + char.charCodeAt(0), 0);

  return colors[value % colors.length];
};

export default function ViewCategoryModal({ category, onClose }) {
  if (!category) return null;

  const details = [
    {
      label: "Category ID",
      value: category.id,
      icon: Hash,
    },
    {
      label: "Total Dresses",
      value: (Number(category.totalDresses) || 0).toLocaleString(),
      icon: Package,
    },
    {
      label: "Total Value",
      value: `$${(Number(category.totalValue) || 0).toLocaleString()}`,
      icon: DollarSign,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--border)] p-5">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[var(--heading)]">
              Category Details
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Complete information about this category.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-[var(--text-secondary)] transition hover:bg-[var(--light-beige)]"
          >
            <X size={21} />
          </button>
        </div>

        <div className="space-y-6 p-6">
          {/* Category Profile */}
          <div className="flex items-center gap-4">
            <div
              className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl text-2xl font-bold text-white shadow-sm ${getAvatarColor(
                category.name,
              )}`}
            >
              {getInitials(category.name)}
            </div>

            <div className="min-w-0">
              <h3 className="text-xl font-bold text-[var(--heading)]">
                {category.name}
              </h3>

              <span
                className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                  category.status === "Active"
                    ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                    : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300"
                }`}
              >
                {category.status}
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--light-beige)] p-4">
            <div className="mb-2 flex items-center gap-2 text-[var(--primary)]">
              <FileText size={18} />
              <h4 className="text-sm font-semibold">Description</h4>
            </div>

            <p className="text-sm leading-6 text-[var(--heading)]">
              {category.description || "No description available."}
            </p>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {details.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="rounded-xl border border-[var(--border)] p-4"
                >
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--light-beige)] text-[var(--primary)]">
                    <Icon size={18} />
                  </div>

                  <p className="text-xs text-[var(--text-secondary)]">
                    {item.label}
                  </p>

                  <p className="mt-1 break-all text-base font-bold text-[var(--heading)]">
                    {item.value}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Additional Information */}
          <div className="space-y-3 border-t border-[var(--border)] pt-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[var(--heading)]">
              <Tags size={17} className="text-[var(--primary)]" />
              Additional Information
            </div>

            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="text-[var(--text-secondary)]">
                Category Name
              </span>
              <span className="font-medium text-[var(--heading)]">
                {category.name}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="text-[var(--text-secondary)]">
                Category Status
              </span>
              <span className="font-medium text-[var(--heading)]">
                {category.status}
              </span>
            </div>

            {category.createdAt && (
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="text-[var(--text-secondary)]">Created At</span>
                <span className="font-medium text-[var(--heading)]">
                  {new Date(category.createdAt).toLocaleDateString()}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end border-t border-[var(--border)] p-5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
