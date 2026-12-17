import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Pencil } from "lucide-react";
import useOrders from "../../hooks/useOrders";
import EditOrderForm from "../../components/orders/EditOrderForm";

const EditOrderPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { orders, editOrder } = useOrders();

  const order = orders.find(
    (item) => String(item.id) === String(id)
  );

  const [formData, setFormData] = useState({
    orderStatus: "Pending",
    paymentStatus: "Pending",
    shippingMethod: "",
    trackingNumber: "",
    shippingAddress: "",
    notes: "",
  });

  useEffect(() => {
    if (order) {
      setFormData({
        orderStatus: order.orderStatus || "Pending",
        paymentStatus: order.paymentStatus || "Pending",
        shippingMethod: order.shippingMethod || "",
        trackingNumber: order.trackingNumber || "",
        shippingAddress: order.shippingAddress || "",
        notes: order.notes || "",
      });
    }
  }, [order]);

  const handleSubmit = (event) => {
    event.preventDefault();

    const success = editOrder(id, formData);

    if (success) {
      alert("Order updated successfully.");
      navigate(`/admin/orders/${id}`);
    } else {
      alert("Could not update this order. Please try again.");
    }
  };

  return (
    <div className="min-h-screen space-y-6 bg-[var(--background)] p-4 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[var(--light-beige)] p-3">
            <Pencil size={24} className="text-[var(--primary)]" />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-[var(--heading)]">
              Edit Order
            </h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {order
                ? `Update order ${order.orderNumber || order.id}`
                : "Update order information"}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate(`/admin/orders/${id}`)}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--heading)] hover:bg-[var(--light-beige)]"
        >
          <ArrowLeft size={18} />
          Back to Details
        </button>
      </div>

      {!order ? (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
          <p className="font-medium text-[var(--heading)]">Order not found</p>
          <button
            type="button"
            onClick={() => navigate("/admin/orders")}
            className="mt-4 rounded-xl bg-[var(--primary)] px-4 py-2 text-sm font-semibold text-white"
          >
            Back to Orders
          </button>
        </div>
      ) : (
        <EditOrderForm
          formData={formData}
          onChange={setFormData}
          onSubmit={handleSubmit}
          onCancel={() => navigate(`/admin/orders/${id}`)}
        />
      )}
    </div>
  );
};

export default EditOrderPage;
