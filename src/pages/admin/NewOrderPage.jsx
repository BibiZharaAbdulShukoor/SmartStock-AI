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

  const { dresses = [] } = useDresses();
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
    expectedDeliveryDate: "",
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
        return false;
      }

      const currentStock = Number(dress.quantity ?? dress.stock ?? 0);

      if (!Number.isInteger(quantity) || quantity < 1) {
        setError("Quantity must be at least 1.");
        return false;
      }

      if (quantity > currentStock) {
        setError(`Only ${currentStock} item(s) are available in stock.`);
        return false;
      }

      const price = Number(dress.price);

      if (!Number.isFinite(price) || price < 0) {
        setError("The selected dress has an invalid price.");
        return false;
      }

      // Validate expected delivery date
      if (!formData.expectedDeliveryDate) {
        setError("Please select an expected delivery date.");
        return false;
      }

      const deliveryDate = new Date(
        `${formData.expectedDeliveryDate}T00:00:00`,
      );

      if (Number.isNaN(deliveryDate.getTime())) {
        setError("Please select a valid delivery date.");
        return false;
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

          // Delivery date
          expectedDeliveryDate: formData.expectedDeliveryDate,
          deliveryDate: formData.expectedDeliveryDate,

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
        return false;
      }

      if (!stockUpdate.changed && quantity > 0) {
        removeOrder(newOrder.id);

        setError("Inventory could not be updated. The order was not kept.");

        return false;
      }

      return true;
    } catch (submitError) {
      console.error("Failed to create order:", submitError);

      setError(
        submitError.message || "Something went wrong. Please try again.",
      );

      return false;
    }
  };

  return (
    <div className="min-h-screen p-6">
      {/* Header */}
      <div className="mb-6 flex items-center gap-4">
        <button
          type="button"
          onClick={() => navigate("/admin/orders")}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-600 transition hover:bg-gray-100"
        >
          <ArrowLeft size={20} />
        </button>

        <div>
          <h1 className="text-2xl font-bold text-gray-800">Create New Order</h1>

          <p className="mt-1 text-sm text-gray-500">
            Create a new customer order and update inventory.
          </p>
        </div>
      </div>

      {/* Empty Dresses */}
      {dresses.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
          <ShoppingBag size={40} className="mx-auto mb-3 text-gray-400" />

          <h2 className="text-lg font-semibold text-gray-700">
            No Dresses Available
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Please add dresses to inventory before creating an order.
          </p>
        </div>
      ) : (
        <>
          {/* Error Message */}
          {error && (
            <div
              role="alert"
              className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
            >
              {error}
            </div>
          )}

          {/* Order Form */}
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
