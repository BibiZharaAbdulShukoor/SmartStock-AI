const styles = {
  Pending: "bg-amber-50 text-amber-700",
  Confirmed: "bg-stone-100 text-stone-700",
  Preparing: "bg-orange-50 text-orange-700",
  "Ready for Pickup": "bg-lime-50 text-lime-700",
  Active: "bg-emerald-50 text-emerald-700",
  Rented: "bg-emerald-50 text-emerald-700",
  Returned: "bg-neutral-100 text-neutral-700",
  Completed: "bg-neutral-100 text-neutral-700",
  Overdue: "bg-red-50 text-red-700",
  Cancelled: "bg-rose-50 text-rose-700",
};

export default function RentalStatusBadge({ status = "Pending" }) {
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
        styles[status] || "bg-[var(--light-beige)] text-[var(--heading)]"
      }`}
    >
      {status}
    </span>
  );
}
