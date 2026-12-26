import { useMemo } from "react";
import { CalendarDays, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import StaffPageHeader from "../../components/staff-panel/common/StaffPageHeader";
import OrderStatusBadge from "../../components/staff-panel/orders/OrderStatusBadge";
import { getMyOrders } from "../../services/staffOrderService";
export default function StaffOrderCalendarPage() {
  const navigate = useNavigate();
  const orders = useMemo(
    () =>
      getMyOrders()
        .filter((o) => o.deliveryDate || o.expectedDeliveryDate)
        .sort(
          (a, b) =>
            new Date(a.deliveryDate || a.expectedDeliveryDate) -
            new Date(b.deliveryDate || b.expectedDeliveryDate),
        ),
    [],
  );
  return (
    <div className="space-y-5">
      <StaffPageHeader
        title="Orders Calendar"
        subtitle="Delivery schedule for orders assigned to your staff account."
      />
      <button
        onClick={() => navigate("/staff/orders")}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary)]"
      >
        <ArrowLeft size={16} />
        Back to My Orders
      </button>
      <section className="card overflow-hidden">
        <div className="border-b border-[var(--border)] p-4 font-bold">
          Upcoming deliveries
        </div>
        {orders.length ? (
          <div className="divide-y divide-[var(--border)]">
            {orders.map((o) => (
              <div
                key={o.id}
                className="flex flex-wrap items-center justify-between gap-3 p-4"
              >
                <div>
                  <p className="font-semibold">
                    {o.orderNumber || o.id} · {o.customerName || "Customer"}
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {(o.items || []).map((i) => i.dressName).join(", ") ||
                      "Order items"}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm">
                    {o.deliveryDate || o.expectedDeliveryDate}
                  </span>
                  <OrderStatusBadge status={o.orderStatus} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center">
            <CalendarDays className="mx-auto mb-3 text-[var(--text-secondary)]" />
            <p className="font-semibold">No delivery dates scheduled</p>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Assigned orders with delivery dates will appear here.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
