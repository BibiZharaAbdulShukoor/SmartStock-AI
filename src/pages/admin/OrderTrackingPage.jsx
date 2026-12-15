import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Truck } from "lucide-react";
import useOrders from "../../hooks/useOrders";
import OrderTracking from "../../components/orders/OrderTracking";

const OrderTrackingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { orders } = useOrders();

  const order = orders.find(
    (item) => String(item.id) === String(id)
  );

  return (
    <div className="min-h-screen space-y-6 bg-[var(--background)] p-4 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[var(--light-beige)] p-3">
            <Truck size={24} className="text-[var(--primary)]" />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-[var(--heading)]">
              Order Tracking
            </h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {order
                ? `Track order ${order.orderNumber || order.id}`
                : "Track shipping and delivery information"}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate(`/admin/orders/${id}`)}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--heading)] transition hover:bg-[var(--light-beige)]"
        >
          <ArrowLeft size={18} />
          Back to Details
        </button>
      </div>

      <OrderTracking order={order} />
    </div>
  );
};

export default OrderTrackingPage;
