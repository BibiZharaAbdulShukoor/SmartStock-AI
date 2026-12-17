import { AlertTriangle, X } from "lucide-react";

// Confirmation modal for cancelling an order.
const CancelOrderModal = ({
  isOpen,
  order,
  onConfirm,
  onClose,
}) => {
  if (!isOpen) return null;

  const handleConfirm = () => {
    onConfirm?.(order?.id);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-500/10 text-red-500">
              <AlertTriangle size={22} />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-[var(--heading)]">
                Cancel This Order?
              </h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Confirm whether you want to cancel this order.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-[var(--text-secondary)] transition hover:bg-[var(--background)]"
            aria-label="Close cancellation dialog"
          >
            <X size={19} />
          </button>
        </div>

        <div className="mt-5 rounded-xl bg-[var(--background)] p-4">
          <p className="text-sm text-[var(--text-secondary)]">
            Order Reference
          </p>
          <p className="mt-1 font-semibold text-[var(--heading)]">
            {order?.orderNumber || order?.id || "Selected order"}
          </p>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Customer: {order?.customerName || "Not specified"}
          </p>
        </div>

        <p className="mt-4 text-sm leading-6 text-[var(--text-secondary)]">
          Are you sure you want to cancel this order? The order will remain in
          your records with its status changed to Cancelled.
        </p>

        <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-[var(--border)] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-medium text-[var(--heading)] transition hover:bg-[var(--background)]"
          >
            Keep Order
          </button>

          <button
            type="button"
            onClick={handleConfirm}
            className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            Confirm Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default CancelOrderModal;
