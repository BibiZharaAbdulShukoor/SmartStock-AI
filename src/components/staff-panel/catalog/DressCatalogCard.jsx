import { Heart, Eye, Pencil, Trash2, Shirt } from "lucide-react";
import { panelClass, mutedText } from "./catalogStyles";
import { DressStatusBadge } from "./DressStatusBadge";

export function DressCatalogCard({
  dress,
  onView,
  onEdit,
  onDelete,
  onFavorite,
}) {
  const image = dress.image || dress.imageUrl;
  return (
    <article
      className={`${panelClass} group flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-md`}
    >
      <div className="relative aspect-[4/5] max-h-[220px] overflow-hidden bg-[var(--sidebar-bg)]">
        {image ? (
          <img
            src={image}
            alt={dress.name}
            className="h-full w-full object-contain p-2 transition duration-500 group-hover:scale-105"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-[var(--secondary)]">
            <Shirt size={42} strokeWidth={1} />
          </div>
        )}
        <button
          onClick={() => onFavorite(dress)}
          aria-label="Toggle favorite"
          className={`absolute right-3 top-3 rounded-full bg-white/90 p-1.5 shadow-sm transition hover:scale-105 ${dress.isFavorite ? "text-rose-600" : "text-stone-500"}`}
        >
          <Heart size={15} fill={dress.isFavorite ? "currentColor" : "none"} />
        </button>
        <div className="absolute bottom-3 left-3">
          <DressStatusBadge quantity={dress.quantity} />
        </div>
      </div>
      <div className="flex flex-1 flex-col space-y-2 p-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate font-semibold text-[var(--text-primary)]">
              {dress.name || "Untitled Dress"}
            </h3>
            <p className={`mt-1 truncate text-xs ${mutedText}`}>
              Color: {dress.color || "-"} | ID: {dress.id}
            </p>
          </div>
          <p className="shrink-0 font-bold text-[var(--primary)]">
            ${Number(dress.price || 0).toLocaleString()}
          </p>
        </div>
        <div
          className={`flex items-center justify-between border-t border-[var(--border)] pt-2 text-xs ${mutedText}`}
        >
          <span>Available quantity</span>
          <strong className="text-[var(--text-primary)]">
            {Number(dress.quantity) || 0}
          </strong>
        </div>
        <div className="mt-auto flex items-center gap-2">
          <button
            onClick={() => onView(dress)}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[var(--border)] py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--sidebar-bg)]"
          >
            <Eye size={13} /> View
          </button>
          <button
            onClick={() => onEdit(dress)}
            aria-label="Edit dress"
            className="rounded-lg border border-[var(--border)] p-2 text-[var(--primary)] hover:bg-[var(--sidebar-bg)]"
          >
            <Pencil size={13} />
          </button>
          <button
            onClick={() => onDelete(dress)}
            aria-label="Delete dress"
            className="rounded-lg border border-[var(--border)] p-2 text-red-600 hover:bg-red-50"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>
    </article>
  );
}
