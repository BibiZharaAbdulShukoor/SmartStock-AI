import { Check, X, RotateCcw, CalendarDays } from "lucide-react";

// Manage customer order return requests.
const ReturnManagement = ({
  requests = [],
  onApprove,
  onReject,
}) => {
  if (!requests.length) {
    return (
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
        <RotateCcw
          size={32}
          className="mx-auto mb-3 text-[var(--text-secondary)]"
        />
        <h3 className="font-semibold text-[var(--heading)]">
          No Return Requests
        </h3>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Customer return requests will appear here.
        </p>
      </div>
    );
  }

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-[var(--heading)]">
          Return Requests
        </h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Review and manage customer requests to return purchased dresses.
        </p>
      </div>

      <div className="space-y-4">
        {requests.map((request) => {
          const isPending =
            (request.status || "Pending").toLowerCase() === "pending";

          return (
            <article
              key={request.id}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-[var(--heading)]">
                    {request.orderNumber || request.orderId || "Order"}
                  </p>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {request.customerName || "Customer"}
                  </p>
                </div>

                <span className="rounded-full bg-[var(--light-beige)] px-3 py-1 text-xs font-semibold text-[var(--primary)]">
                  {request.status || "Pending"}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-[var(--text-secondary)]">
                    Return Reason
                  </p>
                  <p className="mt-1 text-sm text-[var(--heading)]">
                    {request.reason || "No reason provided"}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-[var(--text-secondary)]">
                    Refund Amount
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[var(--heading)]">
                    {currency(request.refundAmount)}
                  </p>
                </div>
              </div>

              {request.note && (
                <p className="mt-3 rounded-xl bg-[var(--background)] p-3 text-sm text-[var(--text-secondary)]">
                  {request.note}
                </p>
              )}

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
                <p className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                  <CalendarDays size={14} />
                  {formatDate(request.requestDate || request.createdAt)}
                </p>

                {isPending ? (
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => onReject?.(request.id)}
                      className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-3 py-2 text-sm font-medium text-[var(--heading)] transition hover:bg-[var(--background)]"
                    >
                      <X size={15} />
                      Reject
                    </button>

                    <button
                      type="button"
                      onClick={() => onApprove?.(request.id)}
                      className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-3 py-2 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
                    >
                      <Check size={15} />
                      Approve Return
                    </button>
                  </div>
                ) : (
                  <span className="text-xs text-[var(--text-secondary)]">
                    This request has already been reviewed.
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

// Format monetary values.
const currency = (value) =>
  `$${Number(value || 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

// Format request date.
const formatDate = (value) => {
  if (!value) return "Date not provided";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Date not provided";

  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

export default ReturnManagement;

