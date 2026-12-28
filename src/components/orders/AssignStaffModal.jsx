import { UserRound, X, UserPlus, UserMinus, LoaderCircle } from "lucide-react";

export default function AssignStaffModal({
  order,
  staff = [],
  loading = false,
  error = "",
  onAssign,
  onRemove,
  onClose,
}) {
  if (!order) return null;
  return (
    <div
      className="fixed inset-0 z-[150] flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose?.();
      }}
    >
      <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl">
        <div className="flex items-start justify-between border-b border-[var(--border)] p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[var(--light-beige)] p-2.5 text-[var(--primary)]">
              <UserRound size={21} />
            </div>
            <div>
              <h2 className="font-semibold text-[var(--heading)]">
                Assign Staff
              </h2>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Order {order.orderNumber || order.id}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-[var(--text-secondary)] hover:bg-[var(--background)]"
          >
            <X size={18} />
          </button>
        </div>
        <div className="p-5">
          {order.assignedStaffName && (
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--background)] p-3">
              <div>
                <p className="text-xs text-[var(--text-secondary)]">
                  Currently assigned
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--heading)]">
                  {order.assignedStaffName}
                </p>
              </div>
              <button
                type="button"
                onClick={onRemove}
                className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
              >
                <UserMinus size={14} />
                Remove Assignment
              </button>
            </div>
          )}
          {loading ? (
            <div className="flex items-center justify-center gap-2 py-10 text-sm text-[var(--text-secondary)]">
              <LoaderCircle className="animate-spin" size={18} />
              Loading active staff...
            </div>
          ) : error ? (
            <div className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          ) : staff.length === 0 ? (
            <div className="rounded-xl bg-[var(--background)] p-5 text-center text-sm text-[var(--text-secondary)]">
              No active Staff or Manager accounts were found.
            </div>
          ) : (
            <div className="max-h-[340px] space-y-2 overflow-y-auto">
              {staff.map((person) => (
                <button
                  key={person.id}
                  type="button"
                  onClick={() => onAssign?.(person)}
                  className="flex w-full items-center justify-between gap-3 rounded-xl border border-[var(--border)] p-3 text-left transition hover:border-[var(--primary)] hover:bg-[var(--background)]"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--light-beige)] text-[var(--primary)]">
                      <UserRound size={18} />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold text-[var(--heading)]">
                        {person.name}
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-[var(--text-secondary)]">
                        {person.email || person.role}
                      </span>
                    </span>
                  </span>
                  <span className="shrink-0 rounded-full bg-[var(--light-beige)] px-2.5 py-1 text-[11px] font-semibold text-[var(--primary)]">
                    {person.role}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="flex justify-end border-t border-[var(--border)] p-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-semibold text-[var(--heading)] hover:bg-[var(--background)]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
