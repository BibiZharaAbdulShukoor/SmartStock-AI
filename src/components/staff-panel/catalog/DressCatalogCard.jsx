import { Eye, Shirt } from "lucide-react";
import { panelClass, mutedText } from "./catalogStyles";
import { DressStatusBadge } from "./DressStatusBadge";

export function DressCatalogCard({ dress, onView }) {
  const image = dress.image || dress.imageUrl;

  return (
    <article
      className={`${panelClass} group flex h-full min-w-0 flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-md`}
    >
      {/* Fixed Dress Image Frame */}
      <div className="relative h-[300px] w-full shrink-0 overflow-hidden bg-white">
        {image ? (
          <img
            src={image}
            alt={dress.name || "Dress"}
            className="absolute inset-0 h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[var(--sidebar-bg)] text-[var(--secondary)]">
            <Shirt size={54} strokeWidth={1} />
          </div>
        )}

        <div className="absolute bottom-3 left-3">
          <DressStatusBadge quantity={dress.quantity} />
        </div>
      </div>

      {/* Dress Information */}
      <div className="flex flex-1 flex-col space-y-3 p-4">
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

        {/* Available Quantity */}
        <div
          className={`flex items-center justify-between border-t border-[var(--border)] pt-3 text-xs ${mutedText}`}
        >
          <span>Available quantity</span>

          <strong className="text-[var(--text-primary)]">
            {Number(dress.quantity) || 0}
          </strong>
        </div>

        {/* View Action Only */}
        <div className="mt-auto">
          <button
            onClick={() => onView(dress)}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-[var(--border)] py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:bg-[var(--sidebar-bg)]"
          >
            <Eye size={15} />
            View
          </button>
        </div>
      </div>
    </article>
  );
}
