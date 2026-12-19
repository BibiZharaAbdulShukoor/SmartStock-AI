import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addCustomer, getCustomers } from "../../data/customerStore";
import useNotifications from "../../hooks/useNotifications";
import useDresses from "../../hooks/useDresses";
import useOrders from "../../hooks/useOrders";
import CustomerPurchaseSection from "../../components/customers/CustomerPurchaseSection";
import { getDressById, updateDressQuantity } from "../../services/storage/dressStorage";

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

function AddCustomerPage() {
  const navigate = useNavigate();
  const { addNotification } = useNotifications();
  const { dresses } = useDresses();
  const { createOrder, removeOrder } = useOrders();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    status: "Active",
    segment: "Regular",
    notes: "",
  });

  const [profileImage, setProfileImage] = useState("");
  const [message, setMessage] = useState("");
  const [purchaseEnabled, setPurchaseEnabled] = useState(false);
  const [purchaseData, setPurchaseData] = useState({
    dressId: "",
    quantity: "1",
    purchaseDate: (() => { const date = new Date(); date.setMinutes(date.getMinutes() - date.getTimezoneOffset()); return date.toISOString().slice(0, 10); })(),
    price: "",
    paymentMethod: "Cash",
  });
  const handlePurchaseChange = (field, value) => {
    setPurchaseData((previous) => ({ ...previous, [field]: value }));
    setMessage("");
  };

  // Update form fields
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setMessage("");
  };

  // Select profile image
  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (file) {
      setProfileImage(URL.createObjectURL(file));
    }
  };

  // Save customer and optionally record an in-store purchase
  const handleSubmit = (event) => {
    event.preventDefault();
    setMessage("");

    const name = formData.name.trim();
    const email = formData.email.trim().toLowerCase();
    const phone = formData.phone.trim();

    if (!name || !email || !phone) {
      setMessage("Please fill in all required fields.");
      return;
    }

    const existingCustomers = getCustomers();
    const emailExists = existingCustomers.some(
      (customer) => customer.email?.trim().toLowerCase() === email,
    );

    if (emailExists) {
      setMessage("A customer with this email already exists.");
      return;
    }

    const now = new Date().toISOString();
    const customerId = `CUS-${Date.now()}`;
    let createdOrder = null;
    let stockChanged = false;
    let originalStock = null;
    let selectedDress = null;
    let purchaseTotal = 0;

    try {
      if (purchaseEnabled) {
        selectedDress = getDressById(purchaseData.dressId);

        if (!selectedDress) {
          setMessage("Please select a valid dress for the purchase.");
          return;
        }

        const quantity = Number(purchaseData.quantity);
        const price = Number(purchaseData.price);
        originalStock = Number(selectedDress.quantity ?? selectedDress.stock ?? 0);

        if (!Number.isInteger(quantity) || quantity < 1) {
          setMessage("Purchase quantity must be a whole number greater than zero.");
          return;
        }

        if (quantity > originalStock) {
          setMessage(`Only ${originalStock} item(s) are available in stock.`);
          return;
        }

        if (!Number.isFinite(price) || price < 0) {
          setMessage("Please enter a valid purchase price.");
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
          `In-store sale ${orderNumber} for ${name}`,
        );

        if (!stockResult.changed) {
          setMessage("Inventory could not be updated. No order was created.");
          return;
        }

        stockChanged = true;

        createdOrder = createOrder({
          orderNumber,
          customerId,
          customerName: name,
          customerEmail: email,
          customerPhone: phone,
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
          updateDressQuantity(
            selectedDress.id,
            originalStock,
            "ORDER_ROLLBACK",
            `Stock restored because order ${orderNumber} could not be saved`,
          );
          setMessage("The order could not be saved. Inventory was restored.");
          return;
        }
      }

      const newCustomer = {
        ...formData,
        id: customerId,
        name,
        email,
        phone,
        address: formData.address.trim(),
        city: formData.city.trim(),
        notes: formData.notes.trim(),
        joinDate: now.slice(0, 10),
        totalOrders: createdOrder ? 1 : 0,
        totalSpent: createdOrder ? purchaseTotal : 0,
        avatar: profileImage,
        purchases: createdOrder
          ? [{
              orderId: createdOrder.orderNumber || createdOrder.id,
              item: selectedDress.name,
              category: purchaseData.category.trim(),
              color: purchaseData.color.trim(),
              size: purchaseData.size.trim(),
              date: purchaseData.purchaseDate,
              amount: purchaseTotal,
              quantity: Number(purchaseData.quantity),
              status: "Completed",
            }]
          : [],
        activities: [
          {
            title: createdOrder ? "Customer Added with Purchase" : "Customer Added",
            description: createdOrder
              ? `Customer profile created and an in-store purchase of ${purchaseTotal.toFixed(2)} recorded.`
              : "New customer profile created.",
            date: now,
          },
        ],
      };

      addCustomer(newCustomer);

      const customerSaved = getCustomers().some(
        (customer) => String(customer.id) === String(customerId),
      );

      if (!customerSaved) {
        if (createdOrder) {
          removeOrder(createdOrder.id);
        }

        if (stockChanged) {
          updateDressQuantity(
            selectedDress.id,
            originalStock,
            "ORDER_ROLLBACK",
            "Stock restored because the customer profile could not be saved",
          );
        }

        setMessage("Customer profile could not be saved. The purchase was rolled back.");
        return;
      }

      addNotification({
        sourceId: `customer-added-${customerId}`,
        type: "customer",
        priority: "info",
        title: "New Customer Added",
        description: createdOrder
          ? `${name} was added with an in-store purchase.`
          : `${name} has been added to your customer list.`,
        createdAt: now,
        target: `/admin/customers/${customerId}`,
        icon: "user-round",
      });

      navigate(`/admin/customers/${customerId}`);
    } catch (error) {
      console.error("Failed to save customer:", error);

      if (createdOrder) {
        removeOrder(createdOrder.id);
      }

      if (stockChanged && selectedDress) {
        updateDressQuantity(
          selectedDress.id,
          originalStock,
          "ORDER_ROLLBACK",
          "Stock restored after customer registration failed",
        );
      }

      setMessage(error.message || "Something went wrong. Please try again.");
    }
  };
  const inputClass =
    "mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--heading)] outline-none transition placeholder:text-[var(--text-secondary)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/10";

  const labelClass = "text-sm font-medium text-[var(--heading)]";

  return (
    <div className="min-h-screen space-y-6 bg-[var(--background)] p-4 text-[var(--heading)] sm:p-6 lg:p-8">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={() => navigate("/admin/customers")}
            className="mt-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2.5 text-[var(--heading)] transition hover:bg-[var(--light-beige)]"
            aria-label="Back to customers"
          >
            <ArrowLeft size={19} />
          </button>

          <div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Add New Customer
            </h1>

            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Create a new customer profile for your boutique.
            </p>
          </div>
        </div>
      </div>

      {/* Customer Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Profile Image */}
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex items-center gap-2">
            <UserRound size={19} className="text-[var(--primary)]" />
            <h2 className="font-semibold">Customer Profile</h2>
          </div>

          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-2 border-[var(--border)] bg-[var(--light-beige)]">
              {profileImage ? (
                <img
                  src={profileImage}
                  alt="Customer profile preview"
                  className="h-full w-full object-cover"
                />
              ) : (
                <UserRound size={38} className="text-[var(--primary)]" />
              )}
            </div>

            <div>
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-2.5 text-sm font-medium transition hover:bg-[var(--light-beige)]">
                <Camera size={17} />
                Upload Profile Image
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>

              <p className="mt-2 text-xs text-[var(--text-secondary)]">
                Select an image from your device.
              </p>
            </div>
          </div>
        </section>

        {/* Personal Information */}
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
          <div className="mb-6 flex items-center gap-2">
            <UserRound size={19} className="text-[var(--primary)]" />
            <h2 className="font-semibold">Personal Information</h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label className={labelClass}>
                Full Name <span className="text-red-500">*</span>
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter customer full name"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className={labelClass}>
                Email Address <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <Mail
                  size={17}
                  className="absolute left-4 top-[22px] text-[var(--text-secondary)]"
                />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="customer@example.com"
                  className={`${inputClass} pl-11`}
                  required
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>
                Phone Number <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <Phone
                  size={17}
                  className="absolute left-4 top-[22px] text-[var(--text-secondary)]"
                />

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+93 70 123 4567"
                  className={`${inputClass} pl-11`}
                  required
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>City</label>

              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Enter city"
                className={inputClass}
              />
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>Address</label>

              <div className="relative">
                <MapPin
                  size={17}
                  className="absolute left-4 top-[22px] text-[var(--text-secondary)]"
                />

                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter complete address"
                  className={`${inputClass} pl-11`}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Customer Classification */}
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
          <div className="mb-6 flex items-center gap-2">
            <Users size={19} className="text-[var(--primary)]" />
            <h2 className="font-semibold">Customer Classification</h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label className={labelClass}>Customer Status</label>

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
            </div>

            <div>
              <label className={labelClass}>Customer Segment</label>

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
            </div>
          </div>
        </section>

        {/* Optional In-Store Purchase */}
        <CustomerPurchaseSection
          enabled={purchaseEnabled}
          onToggle={setPurchaseEnabled}
          purchaseData={purchaseData}
          onChange={handlePurchaseChange}
          dresses={dresses}
        />
        {/* Customer Notes */}
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex items-center gap-2">
            <FileText size={19} className="text-[var(--primary)]" />
            <h2 className="font-semibold">Customer Notes</h2>
          </div>

          <label className={labelClass}>Additional Notes</label>

          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows={4}
            placeholder="Add customer preferences, interests, or other important information..."
            className={`${inputClass} resize-y`}
          />
        </section>

        {/* Error Message */}
        {message && (
          <div
            role="alert"
            className="rounded-xl border border-[var(--border)] bg-[var(--light-beige)] p-4 text-sm text-[var(--heading)]"
          >
            {message}
          </div>
        )}

        {/* Form Actions */}
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => navigate("/admin/customers")}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-6 py-3 text-sm font-semibold text-[var(--heading)] transition hover:bg-[var(--light-beige)]"
          >
            <X size={17} />
            Cancel
          </button>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
          >
            <Save size={17} />
            Save Customer
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddCustomerPage;




