export default function CustomerRentalHistory({ rentals = [] }) {
  return (
    <section className="rounded-xl border border-[var(--border)] p-4">
      <h3 className="mb-3 font-semibold">Rental History ({rentals.length})</h3>
      {rentals.length ? rentals.map((rental, index) => (
        <div key={rental.id || rental.rentalId || index} className="border-t border-[var(--border)] py-3 text-sm">
          <p className="font-medium">{rental.rentalNumber || rental.id || `Rental ${index + 1}`}</p>
          <p className="text-xs text-[var(--text-secondary)]">{rental.dressName || rental.dress?.name || rental.customer || "Rental"} · {rental.pickupDate || rental.startDate || "Date unavailable"}</p>
          <span className="text-xs">{rental.status || "Status unavailable"}</span>
        </div>
      )) : <p className="text-sm text-[var(--text-secondary)]">No rentals recorded.</p>}
    </section>
  );
}
