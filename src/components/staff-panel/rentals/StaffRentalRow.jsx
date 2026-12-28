import { Eye, Pencil, ClipboardCheck } from "lucide-react";
import RentalStatusBadge from "./RentalStatusBadge";

export default function StaffRentalRow({
  rental,
  onView,
  onEdit,
  onPickup,
  onReturn,
}) {
  const customer =
    rental.customerName || rental.customer?.name || rental.customer || "Unknown Customer";
  const dress =
    rental.dressName || rental.dress?.name || rental.dress || "Unknown Dress";

  const formatDate = (date) => {
    if (!date) return "—";
    return new Date(date).toLocaleDateString();
  };

  return (
    <tr className="border-b border-[var(--border)] transition hover:bg-[var(--light-beige)]/40">
      <td className="whitespace-nowrap px-4 py-4 text-sm font-medium text-[var(--heading)]">
        #{rental.id}
      </td>

      <td className="px-4 py-4">
        <p className="font-medium text-[var(--heading)]">{customer}</p>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          {rental.phone || rental.customerPhone || "No phone"}
        </p>
      </td>

      <td className="px-4 py-4 text-sm text-[var(--heading)]">{dress}</td>

      <td className="whitespace-nowrap px-4 py-4 text-sm text-[var(--text-secondary)]">
        {formatDate(rental.pickupDate)}
      </td>

      <td className="whitespace-nowrap px-4 py-4 text-sm text-[var(--text-secondary)]">
        {formatDate(rental.returnDate)}
      </td>

      <td className="px-4 py-4">
        <RentalStatusBadge status={rental.status} />
      </td>

      <td className="whitespace-nowrap px-4 py-4 text-sm font-semibold text-[var(--heading)]">
        ${Number(rental.totalAmount || rental.amount || 0).toFixed(2)}
      </td>

      <td className="px-4 py-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onView?.(rental)}
            title="View details"
            aria-label="View rental details"
            className="rounded-lg border border-[var(--border)] p-2 text-[var(--primary)] hover:bg-[var(--light-beige)]"
          >
            <Eye size={16} />
          </button>

          <button
            type="button"
            onClick={() => onEdit?.(rental)}
            title="Edit rental"
            aria-label="Edit rental"
            className="rounded-lg border border-[var(--border)] p-2 text-[var(--primary)] hover:bg-[var(--light-beige)]"
          >
            <Pencil size={16} />
          </button>

          {rental.status === "Ready for Pickup" && (
            <button
              type="button"
              onClick={() => onPickup?.(rental)}
              title="Record pickup"
              aria-label="Record pickup"
              className="rounded-lg border border-[var(--border)] p-2 text-[var(--primary)] hover:bg-[var(--light-beige)]"
            >
              <ClipboardCheck size={16} />
            </button>
          )}

          {["Active", "Rented", "Overdue"].includes(rental.status) && (
            <button
              type="button"
              onClick={() => onReturn?.(rental)}
              title="Record return"
              aria-label="Record return"
              className="rounded-lg border border-[var(--border)] p-2 text-[var(--primary)] hover:bg-[var(--light-beige)]"
            >
              <ClipboardCheck size={16} />
            </button>
          )}
        </div>
      </td>
    </tr>
  );
}
