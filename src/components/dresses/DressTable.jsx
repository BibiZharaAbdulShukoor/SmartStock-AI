import { Eye, Pencil, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import StockBadge from "./StockBadge";
import { COLOR_HEX, formatPrice } from "../../utils/dressUtils";

const getInitials = (name = "") => {
  const words = name.trim().split(/\s+/).filter(Boolean);

  if (words.length === 0) return "DR";

  return words
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 3);
};

const getAvatarColor = (name = "") => {
  const palettes = [
    "bg-[#29323D] text-white",
    "bg-[#854C4C] text-white",
    "bg-[#A7A69F] text-white",
    "bg-[#687968] text-white",
    "bg-[#A58A69] text-white",
    "bg-[#77708A] text-white",
  ];

  const index = name
    .split("")
    .reduce((total, character) => total + character.charCodeAt(0), 0);

  return palettes[index % palettes.length];
};

export default function DressTable({
  dresses,
  selectedIds,
  onToggle,
  onToggleAll,
  onDelete,
}) {
  const allSelected =
    dresses.length > 0 &&
    dresses.every((d) => selectedIds.includes(String(d.id)));

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm transition-colors duration-300">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1050px] border-collapse text-left">
          <thead className="bg-[var(--light-beige)] text-sm text-[var(--heading)]">
            <tr>
              <th className="px-4 py-4">
                <input
                  aria-label="Select all dresses"
                  type="checkbox"
                  checked={allSelected}
                  onChange={onToggleAll}
                  className="h-4 w-4 accent-[var(--primary)]"
                />
              </th>

              {[
                "Dress",
                "Dress Name",
                "Category",
                "Size",
                "Color",
                "Price",
                "Quantity",
                "Status",
                "Actions",
              ].map((h) => (
                <th
                  key={h}
                  className="whitespace-nowrap px-3 py-4 font-semibold"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-[var(--border)]">
            {dresses.map((dress) => (
              <tr
                key={dress.id}
                className="transition-colors duration-300 hover:bg-[var(--background)]"
              >
                <td className="px-4 py-3">
                  <input
                    aria-label={`Select ${dress.name}`}
                    type="checkbox"
                    checked={selectedIds.includes(String(dress.id))}
                    onChange={() => onToggle(dress.id)}
                    className="h-4 w-4 accent-[var(--primary)]"
                  />
                </td>

                {/* Automatic Dress Initials */}
                <td className="px-3 py-2">
                  <div
                    title={dress.name}
                    className={`flex h-16 w-14 items-center justify-center rounded-lg border border-[var(--border)] text-sm font-bold tracking-wide shadow-sm ${getAvatarColor(
                      dress.name,
                    )}`}
                  >
                    {getInitials(dress.name)}
                  </div>
                </td>

                <td className="px-3 py-3">
                  <p className="whitespace-nowrap font-semibold text-[var(--heading)]">
                    {dress.name}
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {dress.sku}
                  </p>
                </td>

                <td className="px-3 py-3">
                  <span className="rounded-full bg-[var(--light-beige)] px-3 py-1.5 text-xs font-medium text-[var(--primary)]">
                    {dress.category}
                  </span>
                </td>

                <td className="px-3 py-3 text-sm text-[var(--heading)]">
                  {dress.size}
                </td>

                <td className="px-3 py-3">
                  <span className="inline-flex items-center gap-2 whitespace-nowrap text-sm text-[var(--heading)]">
                    <span
                      className="h-4 w-4 rounded-full border border-black/10"
                      style={{
                        backgroundColor: COLOR_HEX[dress.color] || "#DDD",
                      }}
                    />
                    {dress.color}
                  </span>
                </td>

                <td className="px-3 py-3 text-sm font-medium text-[var(--heading)]">
                  {formatPrice(dress.price)}
                </td>

                <td className="px-3 py-3 text-sm text-[var(--heading)]">
                  {dress.quantity}
                </td>

                <td className="px-3 py-3">
                  <StockBadge quantity={dress.quantity} />
                </td>

                <td className="px-3 py-3">
                  <div className="flex items-center gap-2">
                    <Link
                      title="View details"
                      to={`/admin/dresses/${dress.id}`}
                      className="rounded-lg bg-[var(--light-beige)] p-2 text-[var(--primary)] transition-colors hover:bg-[var(--soft-gold)]"
                    >
                      <Eye size={17} />
                    </Link>

                    <Link
                      title="Edit dress"
                      to={`/admin/dresses/${dress.id}/edit`}
                      className="rounded-lg bg-[var(--light-beige)] p-2 text-[var(--primary)] transition-colors hover:bg-[var(--soft-gold)]"
                    >
                      <Pencil size={17} />
                    </Link>

                    <button
                      type="button"
                      title="Delete dress"
                      onClick={() => onDelete(dress)}
                      className="rounded-lg bg-red-50 p-2 text-red-600 transition-colors hover:bg-red-100 dark:bg-red-950 dark:text-red-400 dark:hover:bg-red-900"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {dresses.length === 0 && (
              <tr>
                <td
                  colSpan="10"
                  className="px-6 py-14 text-center text-sm text-[var(--text-secondary)]"
                >
                  No dresses found. Try changing your search or filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
