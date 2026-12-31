import { Link } from "react-router-dom";
import { useCallback, useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { getMyOrders } from "../../../services/staffOrderService";
import StatusBadge from "../common/StatusBadge";

const getOrderId = (order) => order.orderNumber || order.id || "—";
const getCustomer = (order) =>
  order.customerName ||
  order.customer?.name ||
  order.customer ||
  "Unknown customer";
const getDress = (order) =>
  (Array.isArray(order.items) ? order.items : [])
    .map((item) => item.dressName || item.name)
    .filter(Boolean)
    .join(", ") ||
  order.dressName ||
  order.dress ||
  "—";
const getDate = (order) =>
  order.orderDate || order.createdAt?.slice(0, 10) || order.date || "—";
const getStatus = (order) => order.orderStatus || order.status || "Pending";

export default function MyOrders() {
  const [orders, setOrders] = useState(() => getMyOrders().slice(0, 4));

  const refresh = useCallback(() => {
    setOrders(getMyOrders().slice(0, 4));
  }, []);

  useEffect(() => {
    const events = [
      "smartstock-orders-updated",
      "smartstock:data-updated",
      "smartstock-staff-updated",
      "storage",
    ];

    events.forEach((event) => window.addEventListener(event, refresh));
    return () =>
      events.forEach((event) => window.removeEventListener(event, refresh));
  }, [refresh]);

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
            {orders.length > 0 ? (
              orders.map((order, index) => (
                <tr
                  key={order.id || order.orderNumber || index}
                  className="border-t border-[var(--border)]"
                >
                  <td className="px-5 py-3 font-semibold text-[var(--primary)]">
                    #{getOrderId(order)}
                  </td>
                  <td className="px-5 py-3 text-[var(--heading)]">
                    {getCustomer(order)}
                  </td>
                  <td className="px-5 py-3 text-[var(--text-secondary)]">
                    {getDress(order)}
                  </td>
                  <td className="px-5 py-3 text-[var(--text-secondary)]">
                    {getDate(order)}
                  </td>
                  <td className="px-5 py-3">
                    <StatusBadge status={getStatus(order)} />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={5}
                  className="px-5 py-8 text-center text-sm text-[var(--text-secondary)]"
                >
                  No orders are currently assigned to you.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
