import { Pencil, X, Shirt } from "lucide-react";
import { mutedText } from "./catalogStyles";
import { DressStatusBadge } from "./DressStatusBadge";

export function DressDetailsDrawer({ dress, onClose, onEdit }) {
  if (!dress) return null;
  const image = dress.image || dress.imageUrl;
  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/40"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside className="h-full w-full max-w-md overflow-y-auto bg-[var(--surface)] shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface)] p-4">
          <h2 className="font-bold text-[var(--text-primary)]">
            Dress Details
          </h2>
          <button
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-[var(--sidebar-bg)]"
          >
            <X size={19} />
          </button>
        </div>
        {image ? (
          <img
            src={image}
            alt={dress.name}
            className="h-72 w-full object-cover"
          />
        ) : (
          <div className="flex h-52 items-center justify-center bg-[var(--sidebar-bg)]">
            <Shirt size={56} />
          </div>
        )}
        <div className="space-y-5 p-5">
          <div>
            <h3 className="text-xl font-bold text-[var(--text-primary)]">
              {dress.name}
            </h3>
            <p className={`mt-1 text-sm ${mutedText}`}>ID: {dress.id}</p>
          </div>
          <DressStatusBadge quantity={dress.quantity} />
          <div className="grid grid-cols-2 gap-4">
            {[
              ["Category", dress.category],
              ["Size", dress.size],
              ["Color", dress.color],
              ["Price", `$${Number(dress.price || 0).toLocaleString()}`],
              ["Quantity", dress.quantity],
              ["SKU", dress.sku],
              [
                "Created",
                dress.createdAt
                  ? new Date(dress.createdAt).toLocaleDateString()
                  : "-",
              ],
            ].map(([label, value]) => (
              <div
                key={label}
                className="rounded-xl bg-[var(--sidebar-bg)] p-3"
              >
                <p className={`text-xs ${mutedText}`}>{label}</p>
                <p className="mt-1 break-words text-sm font-semibold text-[var(--text-primary)]">
                  {value || "-"}
                </p>
              </div>
            ))}
          </div>
          <div>
            <h4 className="mb-1 text-sm font-semibold text-[var(--text-primary)]">
              Description
            </h4>
            <p className={`text-sm leading-6 ${mutedText}`}>
              {dress.description || "No description available."}
            </p>
          </div>
          <button
            onClick={() => onEdit(dress)}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary)] py-3 text-sm font-semibold text-white"
          >
            <Pencil size={16} /> Edit Dress
          </button>
        </div>
      </aside>
    </div>
  );
}
