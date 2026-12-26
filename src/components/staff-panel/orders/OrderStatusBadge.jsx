const styles = {
  Pending: "bg-amber-50 text-amber-700",
  Confirmed: "bg-sky-50 text-sky-700",
  Processing: "bg-indigo-50 text-indigo-700",
  Preparing: "bg-orange-50 text-orange-700",
  Ready: "bg-emerald-50 text-emerald-700",
  Shipped: "bg-violet-50 text-violet-700",
  Delivered: "bg-green-50 text-green-700",
  Completed: "bg-green-50 text-green-700",
  Cancelled: "bg-rose-50 text-rose-700",
  Returned: "bg-stone-100 text-stone-700",
};
export default function OrderStatusBadge({ status }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${styles[status] || "bg-stone-100 text-stone-600"}`}
    >
      {status || "Unknown"}
    </span>
  );
}
