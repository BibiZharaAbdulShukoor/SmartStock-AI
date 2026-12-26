import { useMemo } from "react";
import { ArrowLeft, FileBarChart2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import StaffPageHeader from "../../components/staff-panel/common/StaffPageHeader";
import { getMyOrders } from "../../services/staffOrderService";
export default function StaffOrderReportsPage() {
  const navigate = useNavigate();
  const orders = useMemo(() => getMyOrders(), []);
  const delivered = orders.filter((o) =>
    ["Delivered", "Completed"].includes(o.orderStatus),
  ).length;
  const pending = orders.filter((o) =>
    [
      "Pending",
      "Confirmed",
      "Processing",
      "Preparing",
      "Ready",
      "Shipped",
    ].includes(o.orderStatus),
  ).length;
  const cancelled = orders.filter((o) => o.orderStatus === "Cancelled").length;
  const total = orders.reduce((s, o) => s + Number(o.total || 0), 0);
  return (
    <div className="space-y-5">
      <StaffPageHeader
        title="My Order Reports"
        subtitle="A summary of orders assigned to your staff account."
      />
      <button
        onClick={() => navigate("/staff/orders")}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary)]"
      >
        <ArrowLeft size={16} />
        Back to My Orders
      </button>
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {[
          ["Assigned orders", orders.length],
          ["Delivered", delivered],
          ["In progress", pending],
          ["Cancelled", cancelled],
        ].map(([label, value]) => (
          <div key={label} className="card p-5">
            <p className="text-sm text-[var(--text-secondary)]">{label}</p>
            <p className="mt-2 text-2xl font-bold">{value}</p>
          </div>
        ))}
      </div>
      <section className="card p-5">
        <div className="flex items-center gap-2 font-bold">
          <FileBarChart2 size={18} />
          Assigned order value
        </div>
        <p className="mt-3 text-3xl font-bold">
          {new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
          }).format(total)}
        </p>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          Display-only summary. Staff cannot edit prices, discounts, or payment
          records.
        </p>
      </section>
    </div>
  );
}
