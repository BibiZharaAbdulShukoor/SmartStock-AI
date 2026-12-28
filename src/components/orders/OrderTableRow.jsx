import {
  Eye,
  Pencil,
  XCircle,
  Archive,
  RotateCcw,
  Trash2,
  UserRound,
  UserPlus,
} from "lucide-react";

const OrderTableRow = ({
  order,
  selected = false,
  onSelect,
  onView,
  onEdit,
  onCancel,
  onArchive,
  onRestore,
  onDelete,
  onAssignStaff,
  isArchivedView = false,
}) => {
  const firstItem = order.items?.[0];
  const formatCurrency = (amount) =>
    `$${Number(amount || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const formatDate = (date) => {
    if (!date) return "—";
    const parsedDate = new Date(date);
    return Number.isNaN(parsedDate.getTime())
      ? "—"
      : parsedDate.toLocaleDateString();
  };
  const statusStyles = {
    Completed: "bg-[var(--light-beige)] text-[var(--primary)]",
    Delivered: "bg-[var(--light-beige)] text-[var(--primary)]",
    Confirmed: "bg-[#e8eee6] text-[#52694f]",
    Processing: "bg-[#edf0e9] text-[#65745c]",
    Shipped: "bg-[#e9ede5] text-[#596c58]",
    Pending: "bg-amber-50 text-amber-700",
    Cancelled: "bg-red-50 text-red-700",
    Returned: "bg-orange-50 text-orange-700",
  };
  const paymentStyles = {
    Paid: "bg-[var(--light-beige)] text-[var(--primary)]",
    Pending: "bg-amber-50 text-amber-700",
    Partial: "bg-[#edf0e9] text-[#65745c]",
    Failed: "bg-red-50 text-red-700",
    Refunded: "bg-orange-50 text-orange-700",
  };
  const isCancelled = ["Cancelled", "Returned"].includes(order.orderStatus);
  const canArchive = isCancelled && !order.isArchived;
  const buttonClass =
    "rounded-lg border border-[var(--border)] p-2 text-[var(--text-secondary)] transition";

  return (
    <tr className="align-middle transition-colors hover:bg-[var(--background)]">
      <td className="whitespace-nowrap px-5 py-5">
        <input
          type="checkbox"
          checked={selected}
          onChange={(event) => onSelect?.(order.id, event.target.checked)}
          aria-label={`Select ${order.orderNumber || order.id}`}
          className="h-4 w-4 cursor-pointer accent-[var(--primary)]"
        />
      </td>
      <td className="whitespace-nowrap px-5 py-5">
        <span className="font-semibold text-[var(--primary)]">
          {order.orderNumber || order.id}
        </span>
      </td>
      <td className="px-5 py-5">
        <p className="max-w-[210px] truncate font-semibold text-[var(--heading)]">
          {order.customerName || "Unknown Customer"}
        </p>
        <p className="mt-1 max-w-[210px] truncate text-xs text-[var(--text-secondary)]">
          {order.customerEmail || "—"}
        </p>
      </td>
      <td className="px-5 py-5">
        <p className="max-w-[180px] truncate font-medium text-[var(--heading)]">
          {firstItem?.dressName || "—"}
        </p>
        {order.items?.length > 1 && (
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            +{order.items.length - 1} more item(s)
          </p>
        )}
      </td>
      <td className="whitespace-nowrap px-5 py-5 text-[var(--text-secondary)]">
        {formatDate(order.orderDate || order.createdAt)}
      </td>
      <td className="whitespace-nowrap px-5 py-5 font-semibold text-[var(--heading)]">
        {formatCurrency(order.total)}
      </td>
      <td className="whitespace-nowrap px-5 py-5">
        <span
          className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[order.orderStatus] || "bg-[var(--light-beige)] text-[var(--heading)]"}`}
        >
          {order.orderStatus || "Pending"}
        </span>
      </td>
      <td className="whitespace-nowrap px-5 py-5">
        <span
          className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${paymentStyles[order.paymentStatus] || "bg-[var(--light-beige)] text-[var(--heading)]"}`}
        >
          {order.paymentStatus || "Pending"}
        </span>
      </td>
      <td className="whitespace-nowrap px-5 py-5">
        <div className="flex min-w-[175px] flex-col items-start gap-1.5">
          {order.assignedStaffName ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--primary)]">
              <UserRound size={14} />
              {order.assignedStaffName}
            </span>
          ) : (
            <span className="text-xs text-[var(--text-secondary)]">
              Not assigned
            </span>
          )}
          <button
            type="button"
            onClick={() => onAssignStaff?.(order)}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] px-2.5 py-1.5 text-xs font-semibold text-[var(--primary)] transition hover:bg-[var(--light-beige)]"
          >
            <UserPlus size={13} />
            {order.assignedStaffName ? "Change" : "Assign Staff"}
          </button>
        </div>
      </td>
      <td className="whitespace-nowrap px-5 py-5">
        <div className="flex items-center justify-center gap-2">
          <button
            type="button"
            title="View Order"
            onClick={() => onView?.(order)}
            className={`${buttonClass} hover:bg-[var(--light-beige)] hover:text-[var(--primary)]`}
          >
            <Eye size={16} />
          </button>
          {isArchivedView ? (
            <>
              <button
                type="button"
                title="Restore Order"
                onClick={() => onRestore?.(order)}
                className={`${buttonClass} hover:border-green-200 hover:bg-green-50 hover:text-green-700`}
              >
                <RotateCcw size={16} />
              </button>
              <button
                type="button"
                title="Permanently Delete Order"
                onClick={() => onDelete?.(order)}
                className={`${buttonClass} hover:border-red-200 hover:bg-red-50 hover:text-red-600`}
              >
                <Trash2 size={16} />
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                title="Edit Order"
                onClick={() => onEdit?.(order)}
                className={`${buttonClass} hover:bg-[var(--light-beige)] hover:text-[var(--primary)]`}
              >
                <Pencil size={16} />
              </button>
              <button
                type="button"
                title={
                  isCancelled
                    ? "Order already cancelled or returned"
                    : "Cancel Order"
                }
                disabled={isCancelled}
                onClick={() => onCancel?.(order)}
                className={`${buttonClass} hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-30`}
              >
                <XCircle size={16} />
              </button>
              {canArchive && (
                <button
                  type="button"
                  title="Archive Order"
                  onClick={() => onArchive?.(order)}
                  className={`${buttonClass} hover:border-amber-200 hover:bg-amber-50 hover:text-amber-700`}
                >
                  <Archive size={16} />
                </button>
              )}
            </>
          )}
        </div>
      </td>
    </tr>
  );
};

export default OrderTableRow;
