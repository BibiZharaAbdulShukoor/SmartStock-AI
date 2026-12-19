import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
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
import { getDressById, updateDressQuantity } from "../../services/storage/dressStorage";

export default function EditCustomerPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addNotification } = useNotifications();
  const { dresses } = useDresses();
  const { createOrder, removeOrder } = useOrders();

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
  const [purchaseData, setPurchaseData] = useState({
    dressId: "",
    category: "",
    color: "",
    size: "",
    quantity: "1",
    purchaseDate: (() => {
      const date = new Date();
      date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
      return date.toISOString().slice(0, 10);
    })(),
    price: "",
    paymentMethod: "Cash",
  });

  const handlePurchaseChange = (field, value) => {
    setPurchaseData((previous) => ({ ...previous, [field]: value }));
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

  const handleSubmit = (event) => {
    event.preventDefault();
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

    const existingCustomers = getCustomers();
    const emailExists = existingCustomers.some(
      (item) =>
        String(item.id) !== String(id) &&
        item.email?.trim().toLowerCase() === updatedEmail,
    );

    if (emailExists) {
      setMessage("A customer with this email already exists.");
      return;
    }

    const profileChanged =
      Object.keys(formData).some(
        (key) =>
          String(formData[key] ?? "") !==
          String(originalCustomer[key] ?? ""),
      ) || profileImage !== (originalCustomer.avatar || "");

    let createdOrder = null;
    let selectedDress = null;
    let originalStock = null;
    let stockChanged = false;
    let purchaseTotal = 0;

    try {
      if (purchaseEnabled) {
        selectedDress = getDressById(purchaseData.dressId);

        if (!selectedDress) {
          setMessage("Please select a valid dress.");
          return;
        }

        const quantity = Number(purchaseData.quantity);
        const price = Number(purchaseData.price);
        originalStock = Number(
          selectedDress.quantity ?? selectedDress.stock ?? 0,
        );

        if (!Number.isInteger(quantity) || quantity < 1) {
          setMessage("Quantity must be a whole number greater than zero.");
          return;
        }

        if (quantity > originalStock) {
          setMessage(`Only ${originalStock} item(s) are available.`);
          return;
        }

        if (!Number.isFinite(price) || price < 0) {
          setMessage("Please enter a valid price.");
          return;
        }

        if (!purchaseData.category?.trim() || !purchaseData.color?.trim() || !purchaseData.size?.trim()) {
          setMessage("Please enter the dress category, color, and size.");
          return;
        }

        if (!purchaseData.purchaseDate) {
          setMessage("Please select the purchase date.");
          return;
        }

        purchaseTotal = quantity * price;
        const orderNumber = `ORD-${Date.now()}`;

        const stockResult = updateDressQuantity(
          selectedDress.id,
          originalStock - quantity,
          "SALE",
          `In-store sale ${orderNumber} for ${updatedName}`,
        );

        if (!stockResult.changed) {
          setMessage("Inventory could not be updated.");
          return;
        }

        stockChanged = true;

        createdOrder = createOrder({
          orderNumber,
          customerId: originalCustomer.id,
          customerName: updatedName,
          customerEmail: updatedEmail,
          customerPhone: updatedPhone,
          orderType: "In-Store",
          purchaseDate: purchaseData.purchaseDate,
          dressId: selectedDress.id,
          dressName: selectedDress.name,
          category: purchaseData.category.trim(),
          color: purchaseData.color.trim(),
          size: purchaseData.size.trim(),
          quantity,
          price,
          subtotal: purchaseTotal,
          discount: 0,
          total: purchaseTotal,
          paymentMethod: purchaseData.paymentMethod,
          paymentStatus: "Paid",
          orderStatus: "Completed",
          notes: "In-store purchase recorded from customer profile.",
          items: [
            {
              dressId: selectedDress.id,
              dressName: selectedDress.name,
              category: purchaseData.category.trim(),
              color: purchaseData.color.trim(),
              size: purchaseData.size.trim(),
              quantity,
              price,
              subtotal: purchaseTotal,
              total: purchaseTotal,
            },
          ],
        });

        if (!createdOrder) {
          throw new Error("Order could not be saved.");
        }
      }

      const now = new Date().toISOString();

      const newPurchase = createdOrder
        ? {
            orderId: createdOrder.orderNumber || createdOrder.id,
            item: selectedDress.name,
            category: purchaseData.category.trim(),
            color: purchaseData.color.trim(),
            size: purchaseData.size.trim(),
            date: purchaseData.purchaseDate,
            amount: purchaseTotal,
            quantity: Number(purchaseData.quantity),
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
        totalOrders:
          Number(originalCustomer.totalOrders || 0) +
          (createdOrder ? 1 : 0),
        totalSpent:
          Number(originalCustomer.totalSpent || 0) + purchaseTotal,
        purchases: newPurchase
          ? [...(originalCustomer.purchases || []), newPurchase]
          : originalCustomer.purchases || [],
        activities: [
          ...(profileChanged
            ? [{
                title: "Customer Information Updated",
                description: "Customer profile information was updated.",
                date: now,
              }]
            : []),
          ...(createdOrder
            ? [{
                title: "New In-Store Purchase",
                description: `${Number(purchaseData.quantity)} item(s) purchased for ${purchaseTotal.toFixed(2)}.`,
                date: now,
              }]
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
        (item) =>
          String(item.id) === String(id) &&
          Number(item.totalOrders || 0) ===
            Number(updatedCustomer.totalOrders || 0),
      );

      if (!customerSaved) {
        throw new Error("Customer information could not be saved.");
      }

      try {
        addNotification({
          sourceId: `customer-updated-${id}-${Date.now()}`,
          type: "customer",
          priority: updatedCustomer.status === "Blocked" ? "warning" : "info",
          title: createdOrder ? "Customer Purchase Recorded" : "Customer Updated",
          description: createdOrder
            ? `${updatedName} purchased ${purchaseData.quantity} item(s).`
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

      if (createdOrder) {
        removeOrder(createdOrder.id);
      }

      if (stockChanged && selectedDress) {
        updateDressQuantity(
          selectedDress.id,
          originalStock,
          "ORDER_ROLLBACK",
          "Stock restored because customer purchase could not be saved",
        );
      }

      setMessage(error.message || "Something went wrong. Please try again.");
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

  return (
    <main className="min-h-screen  p-4 sm:p-6 lg:p-8">
      {/* Page Header */}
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
          Update customer profile and contact information.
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

        <CustomerPurchaseSection
          enabled={purchaseEnabled}
          onToggle={setPurchaseEnabled}
          purchaseData={purchaseData}
          onChange={handlePurchaseChange}
          dresses={dresses}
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
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
          >
            <Save size={17} />
            Update Customer
          </button>
        </div>
      </form>
    </main>
  );
}







