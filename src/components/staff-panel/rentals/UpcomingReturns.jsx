function parseLocalDate(value) {
  if (!value) return null;
  const parts = String(value).slice(0, 10).split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return Number.isNaN(date.getTime()) ? null : date;
}

function getCustomer(rental) {
  return typeof rental.customer === "object"
    ? rental.customer?.name || "Unknown customer"
    : rental.customer || rental.customerName || "Unknown customer";
}

function getDress(rental) {
  return typeof rental.dress === "object"
    ? rental.dress?.name || "Unknown dress"
    : rental.dress || rental.dressName || "Unknown dress";
}

function formatDate(date) {
  return date.toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function UpcomingReturns({ rentals = [], onView }) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const limit = new Date(today);
  limit.setDate(limit.getDate() + 7);

  const upcoming = rentals
    .filter((rental) => {
      const status = String(rental.status || "").toLowerCase();
      if (["returned", "cancelled"].includes(status)) return false;

      const date = parseLocalDate(rental.returnDate);
      return date && date >= today && date <= limit;
    })
    .sort(
      (a, b) =>
        parseLocalDate(a.returnDate) - parseLocalDate(b.returnDate)
    )
    .slice(0, 5);

  return (
    <section className="card min-w-0 p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h3 className="font-semibold text-[var(--heading)]">Upcoming Returns</h3>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Rentals due within the next 7 days
          </p>
        </div>
        <span className="rounded-full bg-[var(--light-beige)] px-3 py-1 text-sm font-semibold text-[var(--heading)]">
          {upcoming.length}
        </span>
      </div>

      {upcoming.length === 0 ? (
        <p className="rounded-lg bg-[var(--background)] p-4 text-sm text-[var(--text-secondary)]">
          No upcoming returns in the next 7 days.
        </p>
      ) : (
        <div className="space-y-3">
          {upcoming.map((rental) => (
            <div
              key={rental.id || rental.rentalId}
              className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border)] p-3"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[var(--heading)]">
                  {getCustomer(rental)}
                </p>
                <p className="mt-1 truncate text-xs text-[var(--text-secondary)]">
                  {getDress(rental)}
                </p>
                <p className="mt-1 text-xs font-medium text-[var(--primary)]">
                  Due: {formatDate(parseLocalDate(rental.returnDate))}
                </p>
              </div>
              {onView && (
                <button
                  type="button"
                  onClick={() => onView(rental)}
                  className="shrink-0 rounded-lg border border-[var(--border)] px-3 py-2 text-xs font-medium text-[var(--heading)] transition hover:bg-[var(--light-beige)]"
                >
                  View
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}