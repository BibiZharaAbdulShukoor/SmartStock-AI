import StaffRentalRow from "./StaffRentalRow";

export default function StaffRentalsTable({
  rentals = [],
  onView,
  onEdit,
  onPickup,
  onReturn,
}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm transition-shadow duration-300 hover:shadow-md">
      <style>{`
        @keyframes rentalTableEnter {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .rental-table-enter {
          animation: rentalTableEnter 0.5s ease-out both;
        }
        @media (prefers-reduced-motion: reduce) {
          .rental-table-enter { animation: none; }
        }
      `}</style>

      <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
        <div>
          <h2 className="font-semibold text-[var(--heading)]">My Rentals</h2>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            View and manage your assigned rentals
          </p>
        </div>
        <span className="rounded-full bg-[var(--light-beige)] px-3 py-1 text-xs font-semibold text-[var(--primary)]">
          {rentals.length} Rentals
        </span>
      </div>

      {rentals.length === 0 ? (
        <div className="rental-table-enter px-5 py-12 text-center">
          <p className="font-medium text-[var(--heading)]">No rentals found</p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Assigned rentals will appear here.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rental-table-enter">
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-[var(--background)]">
              <tr className="text-xs font-semibold uppercase tracking-wide text-[var(--text-secondary)]">
                <th className="px-4 py-3">Rental ID</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Dress</th>
                <th className="px-4 py-3">Pickup Date</th>
                <th className="px-4 py-3">Return Date</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rentals.map((rental) => (
                <StaffRentalRow
                  key={rental.id}
                  rental={rental}
                  onView={onView}
                  onEdit={onEdit}
                  onPickup={onPickup}
                  onReturn={onReturn}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
