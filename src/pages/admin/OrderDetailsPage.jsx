import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ShoppingBag,
  Pencil,
  Truck,
} from "lucide-react";

import useOrders from "../../hooks/useOrders";
import OrderDetails from "../../components/orders/OrderDetails";
import ReturnRequestForm from "../../components/orders/ReturnRequestForm";
import OrderInvoice from "../../components/orders/OrderInvoice";
const OrderDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { orders, requestReturn } = useOrders();

  const order = orders.find(
    (item) => String(item.id) === String(id)
  );

  const handleReturnRequest = (returnData) => {
    const success = requestReturn(id, returnData);

    if (success) {
      alert("Return request submitted successfully.");
    } else {
      alert("Could not submit the return request.");
    }
  };

  return (
    <div className="min-h-screen space-y-6 bg-[var(--background)] p-4 sm:p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[var(--light-beige)] p-3">
            <ShoppingBag size={24} className="text-[var(--primary)]" />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-[var(--heading)]">
              Order Details
            </h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {order
                ? `Order ${order.orderNumber || order.id}`
                : "View complete order information"}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => navigate("/admin/orders")}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--heading)] transition hover:bg-[var(--light-beige)]"
          >
            <ArrowLeft size={18} />
            Back to Orders
          </button>

          {order && (
            <>
              <button
                type="button"
                onClick={() => navigate(`/admin/orders/${id}/edit`)}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[var(--hover)]"
              >
                <Pencil size={17} />
                Edit Order
              </button>

              <button
                type="button"
                onClick={() => navigate(`/admin/orders/${id}/tracking`)}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--heading)] transition hover:bg-[var(--light-beige)]"
              >
                <Truck size={17} />
                Track Order
              </button>
            </>
          )}
        </div>
      </div>

      <OrderDetails order={order} />

      {order && <OrderInvoice order={order} />}

      {order && (
        <ReturnRequestForm
          order={order}
          onSubmit={handleReturnRequest}
        />
      )}
    </div>
  );
};

export default OrderDetailsPage;







