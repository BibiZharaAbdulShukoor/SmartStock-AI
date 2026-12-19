import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { getOrders } from "../../../services/staffService";
import StatusBadge from "../common/StatusBadge";
export default function MyOrders() {
  const [orders, setOrders] = useState(getOrders().slice(0, 4));
  useEffect(() => {
    const f = () => setOrders(getOrders().slice(0, 4));
    window.addEventListener("smartstock-staff-updated", f);
    return () => window.removeEventListener("smartstock-staff-updated", f);
  }, []);
  return (
    <section className="card overflow-hidden">
      <div className="flex items-center justify-between p-5">
        <div>
          <h2 className="font-bold text-[var(--heading)]">My Recent Orders</h2>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Orders assigned to you
          </p>
        </div>
        <Link
          to="/staff/orders"
          className="flex items-center gap-1 text-xs font-semibold text-[var(--primary)]"
        >
          View all <ArrowRight size={14} />
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead className="bg-[var(--background)] text-xs text-[var(--text-secondary)]">
            <tr>
              {["Order ID", "Customer", "Dress", "Date", "Status"].map((x) => (
                <th key={x} className="px-5 py-3 font-medium">
                  {x}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-t border-[var(--border)]">
                <td className="px-5 py-3 font-semibold text-[var(--primary)]">
                  #{o.id}
                </td>
                <td className="px-5 py-3 text-[var(--heading)]">
                  {o.customer}
                </td>
                <td className="px-5 py-3 text-[var(--text-secondary)]">
                  {o.dress}
                </td>
                <td className="px-5 py-3 text-[var(--text-secondary)]">
                  {o.date}
                </td>
                <td className="px-5 py-3">
                  <StatusBadge status={o.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
