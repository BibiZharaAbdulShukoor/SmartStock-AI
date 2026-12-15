import { useState } from "react";
import { RotateCcw, Send } from "lucide-react";

const ReturnRequestForm = ({ order, onSubmit }) => {
  const [reason, setReason] = useState("");
  const [note, setNote] = useState("");
  const [refundAmount, setRefundAmount] = useState(
    String(Number(order?.total || 0))
  );

  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!reason.trim()) {
      setError("Please select a return reason.");
      return;
    }

    if (
      refundAmount === "" ||
      !Number.isFinite(Number(refundAmount)) ||
      Number(refundAmount) < 0 ||
      Number(refundAmount) > Number(order?.total || 0)
    ) {
      setError("Enter a valid refund amount.");
      return;
    }

    setError("");

    onSubmit({
      reason: reason.trim(),
      note: note.trim(),
      refundAmount: Number(refundAmount),
      customerName: order.customerName || "",
    });
  };

  if (!order) return null;

  const alreadyRequested = (order.returnRequests || []).some(
    (request) => request.status === "Pending" || request.status === "Approved"
  );

  if (alreadyRequested) {
    return (
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <h2 className="flex items-center gap-2 font-semibold text-[var(--heading)]">
          <RotateCcw size={19} className="text-[var(--primary)]" />
          Return Request
        </h2>
        <p className="mt-3 text-sm text-[var(--text-secondary)]">
          A return request already exists for this order.
        </p>
      </section>
    );
  }

  const unavailable = ["Cancelled", "Returned"].includes(order.orderStatus);

  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
      <div className="mb-5">
        <h2 className="flex items-center gap-2 font-semibold text-[var(--heading)]">
          <RotateCcw size={19} className="text-[var(--primary)]" />
          Request Order Return
        </h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Submit a return request for this order.
        </p>
      </div>

      {unavailable ? (
        <p className="rounded-xl bg-[var(--background)] p-4 text-sm text-[var(--text-secondary)]">
          A return cannot be requested for a cancelled or already returned order.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--heading)]">
              Return Reason *
            </label>
            <select
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--heading)] outline-none focus:border-[var(--primary)]"
              required
            >
              <option value="">Select a reason</option>
              <option value="Wrong item received">Wrong item received</option>
              <option value="Damaged item">Damaged item</option>
              <option value="Wrong size">Wrong size</option>
              <option value="Quality issue">Quality issue</option>
              <option value="Changed my mind">Changed my mind</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--heading)]">
              Refund Amount ($)
            </label>
            <input
              type="number"
              min="0"
              max={Number(order.total || 0)}
              step="0.01"
              value={refundAmount}
              onChange={(event) => setRefundAmount(event.target.value)}
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--heading)] outline-none focus:border-[var(--primary)]"
            />
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Maximum order amount: ${Number(order.total || 0).toFixed(2)}
            </p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--heading)]">
              Additional Notes
            </label>
            <textarea
              rows={3}
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="Describe the reason for your return..."
              className="w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--heading)] outline-none focus:border-[var(--primary)]"
            />
          </div>

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3 text-sm font-medium text-white transition hover:bg-[var(--hover)]"
          >
            <Send size={17} />
            Submit Return Request
          </button>
        </form>
      )}
    </section>
  );
};

export default ReturnRequestForm;
