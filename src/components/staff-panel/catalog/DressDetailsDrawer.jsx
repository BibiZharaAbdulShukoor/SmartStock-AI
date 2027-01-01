import {
  X,
  Shirt,
  Tag,
  Palette,
  Ruler,
  Package,
  CalendarDays,
  Hash,
  DollarSign,
} from "lucide-react";
import { mutedText } from "./catalogStyles";
import { DressStatusBadge } from "./DressStatusBadge";

export function DressDetailsDrawer({ dress, onClose }) {
  if (!dress) return null;

  const image = dress.image || dress.imageUrl;

  const details = [
    { label: "Category", value: dress.category, icon: Tag },
    { label: "Size", value: dress.size, icon: Ruler },
    { label: "Color", value: dress.color, icon: Palette },
    {
      label: "Price",
      value: `$${Number(dress.price || 0).toLocaleString()}`,
      icon: DollarSign,
    },
    { label: "Quantity", value: dress.quantity ?? 0, icon: Package },
    { label: "SKU", value: dress.sku, icon: Hash },
    {
      label: "Created",
      value: dress.createdAt
        ? new Date(dress.createdAt).toLocaleDateString()
        : "-",
      icon: CalendarDays,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative my-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--border)] px-6 py-4">
          <div>
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              Dress Details
            </h2>
            <p className={`mt-1 text-xs ${mutedText}`}>
              Complete information about this dress
            </p>
          </div>

          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded-xl p-2 text-[var(--text-secondary)] transition hover:bg-[var(--sidebar-bg)] hover:text-[var(--text-primary)]"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="max-h-[calc(90vh-80px)] overflow-y-auto p-6">
          {/* Dress Image and Main Information */}
          <div className="flex flex-col gap-5 sm:flex-row">
            <div className="h-64 w-full shrink-0 overflow-hidden rounded-xl bg-[var(--sidebar-bg)] sm:w-52">
              {image ? (
                <img
                  src={image}
                  alt={dress.name || "Dress"}
                  className="h-full w-full object-contain p-2"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              ) : (
                <div className="flex h-full items-center justify-center text-[var(--secondary)]">
                  <Shirt size={64} strokeWidth={1} />
                </div>
              )}
            </div>

            <div className="flex flex-1 flex-col justify-center">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
                Dress Information
              </p>

              <h3 className="text-2xl font-bold text-[var(--text-primary)]">
                {dress.name || "Untitled Dress"}
              </h3>

              <p className={`mt-2 text-sm ${mutedText}`}>
                Dress ID: {dress.id}
              </p>

              <div className="mt-4">
                <DressStatusBadge quantity={dress.quantity} />
              </div>

              <p className="mt-4 text-2xl font-bold text-[var(--primary)]">
                ${Number(dress.price || 0).toLocaleString()}
              </p>
            </div>
          </div>

          {/* Details Grid */}
          <div className="mt-7">
            <h4 className="mb-3 font-semibold text-[var(--text-primary)]">
              Product Details
            </h4>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {details.map(({ label, value, icon: Icon }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--sidebar-bg)] p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--surface)] text-[var(--primary)]">
                    <Icon size={19} />
                  </div>

                  <div className="min-w-0">
                    <p className={`text-xs ${mutedText}`}>{label}</p>

                    <p className="mt-1 break-words text-sm font-semibold text-[var(--text-primary)]">
                      {value || "-"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="mt-6 rounded-xl border border-[var(--border)] p-4">
            <h4 className="mb-2 font-semibold text-[var(--text-primary)]">
              Description
            </h4>

            <p className={`text-sm leading-7 ${mutedText}`}>
              {dress.description || "No description available."}
            </p>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="mt-6 w-full rounded-xl bg-[var(--primary)] py-3 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
