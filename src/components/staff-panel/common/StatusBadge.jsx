const styles = {
  Pending: "bg-amber-50 text-amber-700",
  "In Progress": "bg-sky-50 text-sky-700",
  Completed: "bg-emerald-50 text-emerald-700",
  Processing: "bg-amber-50 text-amber-700",
  Preparing: "bg-violet-50 text-violet-700",
  Ready: "bg-emerald-50 text-emerald-700",
  Delivered: "bg-slate-100 text-slate-600",
  "Ready for Pickup": "bg-emerald-50 text-emerald-700",
  Rented: "bg-indigo-50 text-indigo-700",
  Returned: "bg-slate-100 text-slate-600",
  Cancelled: "bg-rose-50 text-rose-700",
};
export default function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${styles[status] || "bg-[var(--light-beige)] text-[var(--heading)]"}`}
    >
      {status}
    </span>
  );
}
