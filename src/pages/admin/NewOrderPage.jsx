import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ShoppingBag } from "lucide-react";

import useDresses from "../../hooks/useDresses";
import useOrders from "../../hooks/useOrders";
import OrderForm from "../../components/orders/OrderForm";

import {
  getDressById,
  updateDressQuantity,
} from "../../services/storage/dressStorage";

const NewOrderPage = () => {
  const navigate = useNavigate();
  const { dresses } = useDresses();
  const { createOrder, removeOrder } = useOrders();

  const [formData, setFormData] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    shippingAddress: "",
    dressId: "",
    dressName: "",
    quantity: 1,
    price: "",
    paymentMethod: "Cash",
    paymentStatus: "Pending",
    orderStatus: "Pending",
    notes: "",
  });

  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    try {
      const quantity = Number(formData.quantity);
      const dress = getDressById(formData.dressId);

      if (!dress) {
        setError("Please select a valid dress.");
        return;
      }

      const currentStock = Number(dress.quantity ?? dress.stock ?? 0);

      if (!Number.isInteger(quantity) || quantity < 1) {
        setError("Quantity must be at least 1.");
        return;
      }

      if (quantity > currentStock) {
        setError(`Only ${currentStock} item(s) are available in stock.`);
        return;
      }

      const price = Number(dress.price);

      if (!Number.isFinite(price) || price < 0) {
        setError("The selected dress has an invalid price.");
        return;
      }

      const subtotal = quantity * price;
      const orderNumber = `ORD-${Date.now()}`;

      const stockUpdate = updateDressQuantity(
        dress.id,
        currentStock - quantity,
        "SALE",
        `Stock deducted for order ${orderNumber}`,
      );

      let newOrder;

      try {
        newOrder = createOrder({
          orderNumber,
          customerName: formData.customerName.trim(),
          customerEmail: formData.customerEmail.trim(),
          customerPhone: formData.customerPhone.trim(),
          shippingAddress: formData.shippingAddress.trim(),
          dressId: dress.id,
          dressName: dress.name,
          quantity,
          price,
          subtotal,
          discount: 0,
          total: subtotal,
          paymentMethod: formData.paymentMethod,
          paymentStatus: formData.paymentStatus,
          orderStatus: formData.orderStatus,
          notes: formData.notes.trim(),
          items: [
            {
              dressId: dress.id,
              dressName: dress.name,
              quantity,
              price,
            },
          ],
        });
      } catch (orderError) {
        updateDressQuantity(
          dress.id,
          currentStock,
          "ORDER_ROLLBACK",
          `Stock restored because order ${orderNumber} could not be saved`,
        );
        throw orderError;
      }

      if (!newOrder) {
        updateDressQuantity(
          dress.id,
          currentStock,
          "ORDER_ROLLBACK",
          `Stock restored because order ${orderNumber} could not be saved`,
        );
        setError("The order could not be saved. Please try again.");
        return;
      }

      if (!stockUpdate.changed && quantity > 0) {
        removeOrder(newOrder.id);
        setError("Inventory could not be updated. The order was not kept.");
        return;
      }

      window.alert("Order created successfully and inventory updated.");
      navigate("/admin/orders");
    } catch (submitError) {
      console.error("Failed to create order:", submitError);
      setError(
        submitError.message || "Something went wrong. Please try again.",
      );
    }
  };

  return (
    <div className="min-h-screen space-y-6  p-4 sm:p-6 lg:p-8">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => navigate("/admin/orders")}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--heading)] transition hover:bg-[var(--light-beige)]"
          aria-label="Back to orders"
        >
          <ArrowLeft size={19} />
        </button>

        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--light-beige)] text-[var(--primary)]">
            <ShoppingBag size={22} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[var(--heading)]">
              Create New Order
            </h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Register a customer purchase and update inventory.
            </p>
          </div>
        </div>
      </div>

      {dresses.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
          <ShoppingBag
            size={34}
            className="mx-auto text-[var(--text-secondary)]"
          />
          <h2 className="mt-3 text-lg font-semibold text-[var(--heading)]">
            No dresses available
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Add dresses to inventory before creating an order.
          </p>
          <button
            type="button"
            onClick={() => navigate("/admin/dresses/add")}
            className="mt-5 rounded-xl bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-white"
          >
            Add Dress
          </button>
        </div>
      ) : (
        <>
          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          <OrderForm
            formData={formData}
            onChange={setFormData}
            onSubmit={handleSubmit}
            onCancel={() => navigate("/admin/orders")}
            dresses={dresses}
            submitLabel="Create Order"
          />
        </>
      )}
    </div>
  );
};

export default NewOrderPage;
