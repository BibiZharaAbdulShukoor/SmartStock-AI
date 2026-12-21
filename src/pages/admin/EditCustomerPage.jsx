import { useState } from "react";
import { Link, useNavigate, useParams, useLocation } from "react-router-dom";

import {
  ArrowLeft,
  UserRound,
  Mail,
  Phone,
  MapPin,
  Camera,
  Save,
  X,
  FileText,
  Users,
} from "lucide-react";

import { getCustomers, updateCustomers } from "../../data/customerStore";
import useNotifications from "../../hooks/useNotifications";
import useDresses from "../../hooks/useDresses";
import useOrders from "../../hooks/useOrders";
import CustomerPurchaseSection from "../../components/customers/CustomerPurchaseSection";

import {
  getDressById,
  updateDressQuantity,
} from "../../services/storage/dressStorage";

import { getOrders } from "../../services/storage/orderStorage";

const getToday = () => {
  const date = new Date();
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 10);
};

const emptyPurchase = () => ({
  dressId: "",
  category: "",
  color: "",
  size: "",
  quantity: "1",
  purchaseDate: getToday(),
  price: "",
  paymentMethod: "Cash",
});

const normalize = (value) =>
  String(value ?? "")
    .trim()
    .toLowerCase();

const getOrderCustomer = (order) => order.customer || {};

const isOrderForCustomer = (order, customer) => {
  const orderCustomer = getOrderCustomer(order);

  const customerId =
    order.customerId || orderCustomer.id || orderCustomer.customerId;

  if (customerId && String(customerId) === String(customer.id)) {
    return true;
  }

  const email = normalize(order.customerEmail || orderCustomer.email);

  if (email && email === normalize(customer.email)) {
    return true;
  }

  const phone = normalize(order.customerPhone || orderCustomer.phone);

  if (phone && phone === normalize(customer.phone)) {
    return true;
  }

  const name = normalize(order.customerName || orderCustomer.name);

  return Boolean(name && name === normalize(customer.name));
};

const getOrderItem = (order, purchaseItemId) => {
  const items = Array.isArray(order.items) ? order.items : [];

  if (purchaseItemId) {
    return (
      items.find((item) => String(item.id) === String(purchaseItemId)) ||
      items[0] ||
      null
    );
  }

  return items[0] || null;
};

const getOrderPurchaseData = (order, purchaseItemId) => {
  const item = getOrderItem(order, purchaseItemId);

  if (!item) {
    return {
      ...emptyPurchase(),
      dressId: String(order.dressId || ""),
      category: order.category || "",
      color: order.color || "",
      size: order.size || "",
      quantity: String(order.quantity || 1),
      purchaseDate:
        order.purchaseDate || order.createdAt?.slice(0, 10) || getToday(),
      price: String(order.price ?? ""),
      paymentMethod: order.paymentMethod || "Cash",
    };
  }

  return {
    dressId: String(item.dressId || order.dressId || ""),
    category: item.category || order.category || "",
    color: item.color || order.color || "",
    size: item.size || order.size || "",
    quantity: String(item.quantity || order.quantity || 1),
    purchaseDate:
      order.purchaseDate || order.createdAt?.slice(0, 10) || getToday(),
    price: String(item.price ?? order.price ?? ""),
    paymentMethod: order.paymentMethod || "Cash",
  };
};

export default function EditCustomerPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const { addNotification } = useNotifications();
  const { dresses } = useDresses();

  const { createOrder, editOrder, removeOrder } = useOrders();

  const customer = getCustomers().find(
    (item) => String(item.id) === String(id),
  );

  const [formData, setFormData] = useState(() => ({
    name: customer?.name || "",
    email: customer?.email || "",
    phone: customer?.phone || "",
    address: customer?.address || "",
    city: customer?.city || "",
    status: customer?.status || "Active",
    segment: customer?.segment || "Regular",
    notes: customer?.notes || "",
  }));

  const [profileImage, setProfileImage] = useState(customer?.avatar || "");

  const [message, setMessage] = useState("");

  const [purchaseEnabled, setPurchaseEnabled] = useState(false);

  const [purchaseData, setPurchaseData] = useState(emptyPurchase);

  const [editingOrderId, setEditingOrderId] = useState(null);

  const [editingPurchaseItemId, setEditingPurchaseItemId] = useState(null);

  const [editingOriginalOrder, setEditingOriginalOrder] = useState(null);

  const [saving, setSaving] = useState(false);

  const handlePurchaseChange = (field, value) => {
    setPurchaseData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setMessage("");
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setMessage("");
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (file) {
      setProfileImage(URL.createObjectURL(file));
      setMessage("");
    }
  };

  // Load an existing purchase into the form
  const handleEditPurchase = (orderId, purchaseItemId = null) => {
    const order = getOrders().find(
      (item) =>
        String(item.id) === String(orderId) ||
        String(item.orderNumber) === String(orderId),
    );

    if (!order) {
      setMessage("Purchase order could not be found.");
      return;
    }

    const purchase = getOrderPurchaseData(order, purchaseItemId);

    setEditingOrderId(order.id);
    setEditingPurchaseItemId(purchaseItemId);
    setEditingOriginalOrder(order);

    setPurchaseData(purchase);
    setPurchaseEnabled(true);
    setMessage("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Cancel editing and return to new purchase mode
  const handleCancelEdit = () => {
    setEditingOrderId(null);
    setEditingPurchaseItemId(null);
    setEditingOriginalOrder(null);

    setPurchaseData(emptyPurchase());
    setPurchaseEnabled(false);
    setMessage("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (saving) return;

    setMessage("");

    const originalCustomer = getCustomers().find(
      (item) => String(item.id) === String(id),
    );

    if (!originalCustomer) {
      setMessage("Customer not found.");
      return;
    }

    const updatedName = formData.name.trim();
    const updatedEmail = formData.email.trim().toLowerCase();
    const updatedPhone = formData.phone.trim();

    if (!updatedName || !updatedEmail) {
      setMessage("Name and email are required.");
      return;
    }

    const emailExists = getCustomers().some(
      (item) =>
        String(item.id) !== String(id) &&
        normalize(item.email) === normalize(updatedEmail),
    );

    if (emailExists) {
      setMessage("A customer with this email already exists.");
      return;
    }

    const profileChanged =
      Object.keys(formData).some(
        (key) =>
          String(formData[key] ?? "") !== String(originalCustomer[key] ?? ""),
      ) || profileImage !== (originalCustomer.avatar || "");

    let selectedDress = null;
    let oldDress = null;

    let originalStock = null;
    let oldOriginalStock = null;

    let stockChanged = false;
    let createdOrder = null;
    let orderUpdated = false;

    try {
      setSaving(true);

      let purchaseTotal = 0;
      let purchaseQuantity = 0;

      let oldPurchaseTotal = 0;

      let updatedOrderData = null;

      if (purchaseEnabled) {
        selectedDress = getDressById(purchaseData.dressId);

        if (!selectedDress) {
          throw new Error("Please select a valid dress.");
        }

        purchaseQuantity = Number(purchaseData.quantity);

        const price = Number(purchaseData.price);

        if (!Number.isInteger(purchaseQuantity) || purchaseQuantity < 1) {
          throw new Error("Quantity must be a whole number greater than zero.");
        }

        if (!Number.isFinite(price) || price < 0) {
          throw new Error("Please enter a valid price.");
        }

        if (
          !purchaseData.category?.trim() ||
          !purchaseData.color?.trim() ||
          !purchaseData.size?.trim()
        ) {
          throw new Error("Please enter the dress category, color, and size.");
        }

        if (!purchaseData.purchaseDate) {
          throw new Error("Please select the purchase date.");
        }

        purchaseTotal = purchaseQuantity * price;

        const isEditing = Boolean(editingOrderId);

        const oldOrder = isEditing
          ? getOrders().find(
              (order) => String(order.id) === String(editingOrderId),
            )
          : null;

        if (isEditing && !oldOrder) {
          throw new Error("The original purchase could not be found.");
        }

        const oldItem = isEditing
          ? getOrderItem(oldOrder, editingPurchaseItemId)
          : null;

        const oldQuantity = isEditing
          ? Number(oldItem?.quantity ?? oldOrder.quantity ?? 1)
          : 0;

        const oldPrice = isEditing
          ? Number(oldItem?.price ?? oldOrder.price ?? 0)
          : 0;

        oldPurchaseTotal = oldQuantity * oldPrice;

        const sameDress =
          isEditing &&
          String(oldItem?.dressId || oldOrder.dressId) ===
            String(selectedDress.id);

        originalStock = Number(
          selectedDress.quantity ?? selectedDress.stock ?? 0,
        );

        const effectiveStock = sameDress
          ? originalStock + oldQuantity
          : originalStock;

        if (purchaseQuantity > effectiveStock) {
          throw new Error(`Only ${effectiveStock} item(s) are available.`);
        }

        // Get the original dress if the dress has changed
        if (isEditing && !sameDress) {
          oldDress = getDressById(oldItem?.dressId || oldOrder.dressId);

          if (!oldDress) {
            throw new Error(
              "The original dress could not be found in inventory.",
            );
          }

          oldOriginalStock = Number(oldDress.quantity ?? oldDress.stock ?? 0);
        }

        const orderNumber = oldOrder?.orderNumber || `ORD-${Date.now()}`;

        const newItem = {
          ...(oldItem || {}),
          dressId: selectedDress.id,
          dressName: selectedDress.name,
          category: purchaseData.category.trim(),
          color: purchaseData.color.trim(),
          size: purchaseData.size.trim(),
          quantity: purchaseQuantity,
          price,
          subtotal: purchaseTotal,
          total: purchaseTotal,
        };

        const oldItems = Array.isArray(oldOrder?.items) ? oldOrder.items : [];

        const updatedItems = isEditing
          ? oldItems.length
            ? oldItems.map((item, index) =>
                editingPurchaseItemId
                  ? String(item.id) === String(editingPurchaseItemId)
                    ? newItem
                    : item
                  : index === 0
                    ? newItem
                    : item,
              )
            : [newItem]
          : [newItem];

        const itemsTotal = updatedItems.reduce(
          (sum, item) =>
            sum + Number(item.price || 0) * Number(item.quantity || 0),
          0,
        );

        updatedOrderData = {
          ...(oldOrder || {}),
          customerId: originalCustomer.id,
          customerName: updatedName,
          customerEmail: updatedEmail,
          customerPhone: updatedPhone,
          orderType: oldOrder?.orderType || "In-Store",
          purchaseDate: purchaseData.purchaseDate,
          dressId: selectedDress.id,
          dressName: selectedDress.name,
          category: purchaseData.category.trim(),
          color: purchaseData.color.trim(),
          size: purchaseData.size.trim(),
          quantity: purchaseQuantity,
          price,
          subtotal: itemsTotal,
          discount: oldOrder?.discount || 0,
          total: itemsTotal,
          paymentMethod: purchaseData.paymentMethod,
          paymentStatus: oldOrder?.paymentStatus || "Paid",
          orderStatus: oldOrder?.orderStatus || "Completed",
          notes:
            oldOrder?.notes ||
            "In-store purchase recorded from customer profile.",
          items: updatedItems,
        };

        // Adjust stock only after all validations pass
        if (sameDress) {
          const newStock = originalStock + oldQuantity - purchaseQuantity;

          if (newStock !== originalStock) {
            const result = updateDressQuantity(
              selectedDress.id,
              newStock,
              "SALE_ADJUSTMENT",
              `Purchase ${orderNumber} updated.`,
            );

            if (!result.changed) {
              throw new Error("Inventory could not be updated.");
            }

            stockChanged = true;
          }
        } else if (isEditing) {
          // Restore the old dress
          const restoredStock = oldOriginalStock + oldQuantity;

          const restoreResult = updateDressQuantity(
            oldDress.id,
            restoredStock,
            "SALE_ROLLBACK",
            `Purchase ${orderNumber} dress changed.`,
          );

          if (!restoreResult.changed) {
            throw new Error("Original dress stock could not be restored.");
          }

          stockChanged = true;

          // Reduce stock of the new dress
          const newStock = originalStock - purchaseQuantity;

          const reduceResult = updateDressQuantity(
            selectedDress.id,
            newStock,
            "SALE",
            `Purchase ${orderNumber} updated.`,
          );

          if (!reduceResult.changed) {
            updateDressQuantity(
              oldDress.id,
              oldOriginalStock,
              "SALE_ROLLBACK",
              "Inventory rollback after failed purchase update.",
            );

            stockChanged = false;

            throw new Error("New dress stock could not be updated.");
          }
        } else {
          const newStock = originalStock - purchaseQuantity;

          const result = updateDressQuantity(
            selectedDress.id,
            newStock,
            "SALE",
            `In-store purchase ${orderNumber} for ${updatedName}`,
          );

          if (!result.changed) {
            throw new Error("Inventory could not be updated.");
          }

          stockChanged = true;
        }

        // Update existing order or create a new order
        if (isEditing) {
          const success = editOrder(editingOrderId, updatedOrderData);

          if (!success) {
            throw new Error("Existing purchase could not be updated.");
          }

          orderUpdated = true;
        } else {
          createdOrder = createOrder(updatedOrderData);

          if (!createdOrder) {
            throw new Error("New purchase could not be saved.");
          }
        }
      }

      const now = new Date().toISOString();

      // Recalculate customer totals from actual orders
      const savedOrders = getOrders().filter((order) =>
        isOrderForCustomer(order, {
          ...originalCustomer,
          name: updatedName,
          email: updatedEmail,
          phone: updatedPhone,
        }),
      );

      const totalOrders = savedOrders.length;

      const totalSpent = savedOrders.reduce(
        (sum, order) =>
          sum +
          Number(
            order.total ??
              order.totalAmount ??
              order.grandTotal ??
              order.subtotal ??
              0,
          ),
        0,
      );

      const newPurchase = createdOrder
        ? {
            orderId: createdOrder.orderNumber || createdOrder.id,
            item: selectedDress.name,
            category: purchaseData.category.trim(),
            color: purchaseData.color.trim(),
            size: purchaseData.size.trim(),
            date: purchaseData.purchaseDate,
            amount: purchaseTotal,
            quantity: purchaseQuantity,
            status: "Completed",
          }
        : null;

      const updatedCustomer = {
        ...originalCustomer,
        ...formData,
        name: updatedName,
        email: updatedEmail,
        phone: updatedPhone,
        address: formData.address.trim(),
        city: formData.city.trim(),
        notes: formData.notes.trim(),
        avatar: profileImage,

        totalOrders,
        totalSpent,

        purchases: newPurchase
          ? [...(originalCustomer.purchases || []), newPurchase]
          : (originalCustomer.purchases || []).map((purchase) => {
              if (
                String(purchase.orderId || purchase.id) !==
                String(editingOriginalOrder?.orderNumber || editingOrderId)
              ) {
                return purchase;
              }

              return {
                ...purchase,
                item: selectedDress.name,
                category: purchaseData.category.trim(),
                color: purchaseData.color.trim(),
                size: purchaseData.size.trim(),
                date: purchaseData.purchaseDate,
                amount: purchaseTotal,
                quantity: purchaseQuantity,
              };
            }),

        activities: [
          ...(profileChanged
            ? [
                {
                  title: "Customer Information Updated",
                  description: "Customer profile information was updated.",
                  date: now,
                },
              ]
            : []),

          ...(createdOrder
            ? [
                {
                  title: "New In-Store Purchase",
                  description: `${purchaseQuantity} item(s) purchased for $${purchaseTotal.toFixed(2)}.`,
                  date: now,
                },
              ]
            : []),

          ...(orderUpdated
            ? [
                {
                  title: "Purchase Updated",
                  description: `Purchase ${editingOriginalOrder?.orderNumber || editingOrderId} was updated.`,
                  date: now,
                },
              ]
            : []),

          ...(originalCustomer.activities || []),
        ],
      };

      updateCustomers((previousCustomers) =>
        previousCustomers.map((item) =>
          String(item.id) === String(id) ? updatedCustomer : item,
        ),
      );

      const customerSaved = getCustomers().some(
        (item) => String(item.id) === String(id),
      );

      if (!customerSaved) {
        throw new Error("Customer information could not be saved.");
      }

      try {
        addNotification({
          sourceId: `customer-updated-${id}-${Date.now()}`,
          type: "customer",
          priority: updatedCustomer.status === "Blocked" ? "warning" : "info",
          title: createdOrder
            ? "Customer Purchase Recorded"
            : orderUpdated
              ? "Customer Purchase Updated"
              : "Customer Updated",
          description: createdOrder
            ? `${updatedName} purchased ${purchaseQuantity} item(s).`
            : orderUpdated
              ? `${updatedName}'s purchase was updated.`
              : `${updatedName}'s profile was updated successfully.`,
          createdAt: now,
          target: `/admin/customers/${id}`,
          icon: "user-round",
        });
      } catch (notificationError) {
        console.error("Notification could not be created:", notificationError);
      }

      navigate(`/admin/customers/${id}`);
    } catch (error) {
      console.error("Failed to update customer:", error);

      // Roll back newly created order
      if (createdOrder) {
        removeOrder(createdOrder.id);
      }

      // Roll back stock changes
      if (stockChanged && selectedDress) {
        const currentSelectedDress = getDressById(selectedDress.id);

        if (currentSelectedDress && originalStock !== null) {
          updateDressQuantity(
            selectedDress.id,
            originalStock,
            "ORDER_ROLLBACK",
            "Stock restored after failed customer update.",
          );
        }

        if (oldDress && oldOriginalStock !== null) {
          updateDressQuantity(
            oldDress.id,
            oldOriginalStock,
            "ORDER_ROLLBACK",
            "Original stock restored after failed customer update.",
          );
        }
      }

      setMessage(error.message || "Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--heading)] outline-none transition placeholder:text-[var(--text-secondary)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/10";

  const labelClass = "text-sm font-medium text-[var(--heading)]";

  if (!customer) {
    return (
      <main className="min-h-screen bg-[var(--background)] p-6 sm:p-8">
        <h1 className="text-2xl font-semibold text-[var(--heading)]">
          Customer not found
        </h1>

        <button
          onClick={() => navigate("/admin/customers")}
          className="mt-4 text-sm font-semibold text-[var(--primary)] hover:underline"
        >
          Back to Customers
        </button>
      </main>
    );
  }

  const editingOldItem = editingOriginalOrder
    ? getOrderItem(editingOriginalOrder, editingPurchaseItemId)
    : null;

  const sameDressAsOriginal =
    editingOldItem &&
    String(editingOldItem.dressId || editingOriginalOrder.dressId) ===
      String(purchaseData.dressId);

  const oldQuantity = Number(
    editingOldItem?.quantity ?? editingOriginalOrder?.quantity ?? 0,
  );

  const currentSelectedDress = dresses.find(
    (dress) => String(dress.id) === String(purchaseData.dressId),
  );

  const availableStock = currentSelectedDress
    ? Number(currentSelectedDress.quantity ?? currentSelectedDress.stock ?? 0) +
      (sameDressAsOriginal ? oldQuantity : 0)
    : 0;

  return (
    <main className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="mb-6">
        <Link
          to={`/admin/customers/${customer.id}`}
          className="mb-3 inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--primary)]"
        >
          <ArrowLeft size={17} />
          Back to Customer Details
        </Link>

        <h1 className="text-2xl font-bold text-[var(--heading)]">
          Edit Customer
        </h1>

        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Update customer profile and purchase information.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Profile Image */}
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
          <div className="mb-4 flex items-center gap-2">
            <UserRound size={19} className="text-[var(--primary)]" />

            <h2 className="text-lg font-bold text-[var(--heading)]">
              Profile Image
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl bg-[var(--light-beige)]">
              {profileImage ? (
                <img
                  src={profileImage}
                  alt={customer.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <UserRound size={35} className="text-[var(--primary)]" />
              )}
            </div>

            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border)] px-4 py-3 text-sm font-medium text-[var(--heading)] transition hover:bg-[var(--light-beige)]">
              <Camera size={17} />
              Change Photo
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>
          </div>
        </section>

        {/* Personal Information */}
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex items-center gap-2">
            <UserRound size={19} className="text-[var(--primary)]" />

            <h2 className="text-lg font-bold text-[var(--heading)]">
              Personal Information
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className={labelClass}>
              Full Name *
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className={inputClass}
                placeholder="Enter full name"
              />
            </label>

            <label className={labelClass}>
              Email Address *
              <span className="mt-2 flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3">
                <Mail size={17} className="text-[var(--text-secondary)]" />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-transparent py-3 text-sm text-[var(--heading)] outline-none"
                  placeholder="customer@example.com"
                />
              </span>
            </label>

            <label className={labelClass}>
              Phone Number
              <span className="mt-2 flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3">
                <Phone size={17} className="text-[var(--text-secondary)]" />

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-transparent py-3 text-sm text-[var(--heading)] outline-none"
                  placeholder="+93 70 000 0000"
                />
              </span>
            </label>

            <label className={labelClass}>
              City
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                className={inputClass}
                placeholder="Enter city"
              />
            </label>

            <label className={`${labelClass} sm:col-span-2`}>
              Address
              <span className="mt-2 flex items-start gap-2 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3">
                <MapPin
                  size={17}
                  className="mt-3 text-[var(--text-secondary)]"
                />

                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows={3}
                  className="w-full resize-y bg-transparent py-3 text-sm text-[var(--heading)] outline-none"
                  placeholder="Enter full address"
                />
              </span>
            </label>
          </div>
        </section>

        {/* Customer Status */}
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex items-center gap-2">
            <Users size={19} className="text-[var(--primary)]" />

            <h2 className="text-lg font-bold text-[var(--heading)]">
              Customer Status & Segment
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className={labelClass}>
              Status
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Blocked">Blocked</option>
              </select>
            </label>

            <label className={labelClass}>
              Customer Segment
              <select
                name="segment"
                value={formData.segment}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="Regular">Regular</option>
                <option value="VIP">VIP</option>
                <option value="New">New</option>
              </select>
            </label>
          </div>
        </section>

        {/* Purchase Information */}
        <CustomerPurchaseSection
          enabled={purchaseEnabled}
          onToggle={setPurchaseEnabled}
          purchaseData={purchaseData}
          onChange={handlePurchaseChange}
          dresses={dresses}
          editingPurchase={Boolean(editingOrderId)}
          onCancelEdit={handleCancelEdit}
          availableStock={availableStock}
        />

        {/* Customer Notes */}
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
          <div className="mb-4 flex items-center gap-2">
            <FileText size={19} className="text-[var(--primary)]" />

            <h2 className="text-lg font-bold text-[var(--heading)]">
              Customer Notes
            </h2>
          </div>

          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows={4}
            className={inputClass}
            placeholder="Add notes about customer preferences..."
          />
        </section>

        {message && (
          <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {message}
          </p>
        )}

        {/* Form Actions */}
        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <Link
            to={`/admin/customers/${customer.id}`}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] px-5 py-3 text-sm font-semibold text-[var(--heading)] transition hover:bg-[var(--light-beige)]"
          >
            <X size={17} />
            Cancel
          </Link>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Save size={17} />
            {saving ? "Saving..." : "Update Customer"}
          </button>
        </div>
      </form>
    </main>
  );
}
