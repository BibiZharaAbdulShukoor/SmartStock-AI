import { useState } from "react";
import { DollarSign, X, AlertCircle } from "lucide-react";

// Modal for confirming a customer order refund.
const RefundModal = ({
  isOpen,
  request,
  onConfirm,
  onClose,
}) => {
  const [refundAmount, setRefundAmount] = useState(
    Number(request?.refundAmount || request?.total || 0)
  );

  if (!isOpen) return null;

  const handleSubmit = (event) => {
    event.preventDefault();

    const amount = Number(refundAmount);

    if (!Number.isFinite(amount) || amount <= 0) return;

    onConfirm?.({
      requestId: request?.id,
      refundAmount: amount,
    });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--light-beige)] text-[var(--primary)]">
              <DollarSign size={22} />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-[var(--heading)]">
                Process Refund
              </h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Confirm the refund amount.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-[var(--text-secondary)] transition hover:bg-[var(--background)]"
            aria-label="Close refund dialog"
          >
            <X size={19} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div className="rounded-xl bg-[var(--background)] p-4">
            <p className="text-xs text-[var(--text-secondary)]">
              Order Reference
            </p>
            <p className="mt-1 font-semibold text-[var(--heading)]">
              {request?.orderNumber || request?.orderId || "Order"}
            </p>
          </div>

          <div>
            <label
              htmlFor="refund-amount"
              className="mb-2 block text-sm font-medium text-[var(--heading)]"
            >
              Refund Amount ($)
            </label>

            <input
              id="refund-amount"
              type="number"
              min="0.01"
              step="0.01"
              required
              value={refundAmount}
              onChange={(event) => setRefundAmount(event.target.value)}
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-[var(--heading)] outline-none focus:border-[var(--primary)]"
            />
          </div>

          <div className="flex gap-2 rounded-xl bg-[var(--light-beige)] p-3 text-sm text-[var(--heading)]">
            <AlertCircle
              size={18}
              className="mt-0.5 shrink-0 text-[var(--primary)]"
            />
            <p>
              This action records the refund in the order management system.
              It does not transfer money through a payment gateway.
            </p>
          </div>

          <div className="flex flex-wrap justify-end gap-3 border-t border-[var(--border)] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-medium text-[var(--heading)] transition hover:bg-[var(--background)]"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--hover)]"
            >
              Confirm Refund
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RefundModal;


