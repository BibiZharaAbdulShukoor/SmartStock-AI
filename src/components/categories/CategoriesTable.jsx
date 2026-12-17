import { Eye, Pencil, Trash2 } from "lucide-react";

// Generate initials from category name
const getInitials = (name) => {
  if (!name) return "?";

  return name
    .trim()
    .split(/\s+/)
    .slice(0, 3)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();
};

// Generate consistent avatar color based on category name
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

export default function CategoriesTable({
  categories,
  selected,
  setSelected,
  onView,
  onEdit,
  onDelete,
}) {
  const allSelected =
    categories.length > 0 &&
    categories.every((item) => selected.includes(item.id));

  const toggleAll = () => {
    setSelected(
      allSelected
        ? selected.filter((id) => !categories.some((c) => c.id === id))
        : [...new Set([...selected, ...categories.map((c) => c.id)])],
    );
  };

  const toggleOne = (id) => {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm transition-colors duration-300">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1000px] text-left">
          <thead className="bg-[var(--light-beige)] text-sm text-[var(--heading)]">
            <tr>
              <th className="px-4 py-4">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={toggleAll}
                  className="h-4 w-4 accent-[var(--primary)]"
                />
              </th>

              {[
                "Category Image",
                "Category Name",
                "Description",
                "Total Dresses",
                "Total Value",
                "Status",
                "Actions",
              ].map((heading) => (
                <th
                  key={heading}
                  className="whitespace-nowrap px-3 py-4 font-semibold"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-[var(--border)]">
            {categories.map((category) => (
              <tr
                key={category.id}
                className="transition-colors hover:bg-[var(--light-beige)]"
              >
                <td className="px-4 py-3">
                  <input
                    type="checkbox"
                    checked={selected.includes(category.id)}
                    onChange={() => toggleOne(category.id)}
                    className="h-4 w-4 accent-[var(--primary)]"
                  />
                </td>

                {/* Category Initials */}
                <td className="px-3 py-2">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-lg border border-[var(--border)] text-sm font-bold text-white shadow-sm ${getAvatarColor(
                      category.name,
                    )}`}
                  >
                    {getInitials(category.name)}
                  </div>
                </td>

                {/* Category Name */}
                <td className="px-3 py-3">
                  <span className="whitespace-nowrap text-sm font-semibold text-[var(--heading)]">
                    {category.name}
                  </span>
                </td>

                {/* Description */}
                <td className="px-3 py-3 text-sm text-[var(--text-secondary)]">
                  {category.description}
                </td>

                {/* Total Dresses */}
                <td className="px-3 py-3 text-sm font-medium text-[var(--heading)]">
                  {(Number(category.totalDresses) || 0).toLocaleString()}
                </td>

                {/* Total Value */}
                <td className="px-3 py-3 text-sm font-medium text-[var(--heading)]">
                  ${(Number(category.totalValue) || 0).toLocaleString()}
                </td>

                {/* Status */}
                <td className="px-3 py-3">
                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                      category.status === "Active"
                        ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                        : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300"
                    }`}
                  >
                    {category.status}
                  </span>
                </td>

                {/* Actions */}
                <td className="px-3 py-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onView(category)}
                      title="View"
                      className="rounded-lg bg-[var(--light-beige)] p-2 text-[var(--primary)] transition hover:bg-[var(--soft-gold)]"
                    >
                      <Eye size={17} />
                    </button>

                    <button
                      onClick={() => onEdit(category)}
                      title="Edit"
                      className="rounded-lg bg-[var(--light-beige)] p-2 text-[var(--primary)] transition hover:bg-[var(--soft-gold)]"
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      onClick={() => onDelete(category)}
                      title="Delete"
                      className="rounded-lg bg-red-50 p-2 text-red-600 transition hover:bg-red-100 dark:bg-red-950/40 dark:text-red-400 dark:hover:bg-red-900/50"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {categories.length === 0 && (
              <tr>
                <td
                  colSpan="9"
                  className="py-12 text-center text-sm text-[var(--text-secondary)]"
                >
                  No categories found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
