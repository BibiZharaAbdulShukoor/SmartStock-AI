import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Users,
  UserCheck,
  Crown,
  UserPlus,
  Search,
  Download,
  Plus,
  MoreHorizontal,
  Eye,
  Pencil,
  Phone,
  Mail,
  MapPin,
  X,
  ChevronLeft,
  ChevronRight,
  FileText,
  BarChart3,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  UserRound,
  Camera,
  Save,
  ShoppingBag,
} from "lucide-react";

import {
  getCustomers as getSharedCustomers,
  updateCustomers,
  subscribeCustomers,
} from "../../data/customerStore";

import { getOrders } from "../../services/storage/orderStorage";
import {
  getDressById,
  updateDressQuantity,
} from "../../services/storage/dressStorage";
import { notifyCustomerRegistered } from "../../services/notificationEvents";
import { getRentals, logStaffActivity } from "../../services/staffService";

import useDresses from "../../hooks/useDresses";
import useOrders from "../../hooks/useOrders";

import CustomerPurchaseSection from "../../components/customers/CustomerPurchaseSection";

import StaffPageHeader from "../../components/staff-panel/common/StaffPageHeader";
import StaffCustomersTable from "../../components/staff-panel/customers/StaffCustomersTable";
import TopCustomers from "../../components/staff-panel/customers/TopCustomers";
import CustomerDetailsDrawer from "../../components/staff-panel/customers/CustomerDetailsDrawer";
import EditCustomerModal from "../../components/staff-panel/customers/EditCustomerModal";

const statusStyles = {
  Active: "bg-emerald-50 text-emerald-700",
  Pending: "bg-amber-50 text-amber-700",
  Inactive: "bg-stone-100 text-stone-600",
  Blocked: "bg-rose-50 text-rose-700",
};

const typeStyles = {
  VIP: "bg-[#f6edda] text-[#98702d]",
  Premium: "bg-[#e9ede5] text-[#52664e]",
  Regular: "bg-stone-100 text-stone-600",
};

const emptyPurchaseData = {
  dressId: "",
  category: "",
  color: "",
  size: "",
  sizeQuantities: {},
  quantity: 1,
  purchaseDate: new Date().toISOString().slice(0, 10),
  price: "",
  paymentMethod: "Cash",
};

const orderMatchesCustomer = (order, customer) => {
  const orderCustomer = order.customer || {};

  const orderCustomerId =
    order.customerId || orderCustomer.id || orderCustomer.customerId;

  if (orderCustomerId && String(orderCustomerId) === String(customer.id))
    return true;

  const email = String(order.customerEmail || orderCustomer.email || "")
    .trim()
    .toLowerCase();

  if (
    email &&
    email ===
      String(customer.email || "")
        .trim()
        .toLowerCase()
  )
    return true;

  const name = String(order.customerName || orderCustomer.name || "")
    .trim()
    .toLowerCase();

  return Boolean(
    name &&
    name ===
      String(customer.name || "")
        .trim()
        .toLowerCase(),
  );
};

const mapCustomerRow = (customer, orders) => {
  const customerOrders = orders.filter((order) =>
    orderMatchesCustomer(order, customer),
  );

  const segment = customer.segment || "Regular";

  const spentFromOrders = customerOrders.reduce((sum, order) => {
    const amount = Number(
      order.total ??
        order.totalAmount ??
        order.grandTotal ??
        order.subtotal ??
        0,
    );

    return sum + (Number.isFinite(amount) ? amount : 0);
  }, 0);

  return {
    ...customer,

    joined: String(customer.joinDate || customer.createdAt || "").slice(0, 10),

    type: segment === "VIP" ? "VIP" : segment === "New" ? "Premium" : "Regular",

    status: customer.status || "Active",

    orders:
      customerOrders.length > 0
        ? customerOrders.length
        : Number(customer.totalOrders || 0),

    spent:
      customerOrders.length > 0
        ? spentFromOrders
        : Number(customer.totalSpent || 0),

    colors: customer.colors || [],
    sizes: customer.sizes || [],
    categories: customer.categories || [],
    style: customer.style || "Not specified",
  };
};

function Avatar({ name, avatar, large = false }) {
  return (
    <div
      className={`${
        large ? "size-14" : "size-10"
      } grid shrink-0 place-items-center overflow-hidden rounded-full bg-[#e9ede5] font-semibold text-[#52664e]`}
    >
      {avatar ? (
        <img
          src={avatar}
          alt={name || "Customer"}
          className="h-full w-full object-cover"
        />
      ) : (
        <span className={large ? "text-lg" : "text-sm"}>
          {(name || "C")
            .split(" ")
            .map((x) => x[0])
            .slice(0, 2)
            .join("")
            .toUpperCase()}
        </span>
      )}
    </div>
  );
}

function StatCard({ item }) {
  const Icon = item.icon;

  return (
    <div className="min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-start gap-4">
        <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#e9ede5] text-[#5f6f5c]">
          <Icon size={21} />
        </div>

        <div className="min-w-0 text-left">
          <p className="text-sm font-medium text-[var(--text-secondary)]">
            {item.label}
          </p>

          <p className="mt-1 text-2xl font-bold text-[var(--heading)]">
            {item.value}
          </p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
        <span className="text-[var(--text-secondary)]">{item.note}</span>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-xs font-semibold text-[var(--text-secondary)]">
        {label}
      </span>

      {children}
    </label>
  );
}

const inputClass =
  "w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--heading)] outline-none transition placeholder:text-[var(--text-secondary)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/10";

// --------------------------------------------------
// ADD CUSTOMER FORM
// Matches Admin AddCustomerPage
// --------------------------------------------------

function CustomerModal({ customer, onClose, onSave, dresses, availableStock }) {
  const [form, setForm] = useState({
    name: customer?.name || "",
    email: customer?.email || "",
    phone: customer?.phone || "",
    city: customer?.city || "",
    address: customer?.address || "",
    status: customer?.status || "Active",
    segment: customer?.segment || "Regular",
    notes: customer?.notes || "",
    avatar: customer?.avatar || "",
  });

  const [purchaseEnabled, setPurchaseEnabled] = useState(false);
  const [purchaseData, setPurchaseData] = useState({
    ...emptyPurchaseData,
  });

  const [avatarError, setAvatarError] = useState("");

  const set = (key, value) => {
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  const handleAvatarChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setAvatarError("Please select a valid image file.");
      event.target.value = "";
      return;
    }

    if (file.size > 1024 * 1024) {
      setAvatarError("Image size must not exceed 1 MB.");
      event.target.value = "";
      return;
    }

    setAvatarError("");

    const reader = new FileReader();

    reader.onload = () => {
      set("avatar", String(reader.result || ""));
    };

    reader.onerror = () => {
      setAvatarError("Unable to read this image. Please try again.");
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    onSave({
      ...form,
      purchaseEnabled,
      purchaseData,
    });
  };

  return (
    <div className="fixed inset-0 z-[80] overflow-y-auto bg-black/40 px-4 py-6 sm:py-8">
      <div className="flex min-h-full items-start justify-center">
        <form
          onSubmit={handleSubmit}
          className="my-auto w-full max-w-3xl space-y-5 rounded-2xl bg-[var(--background)] p-4 shadow-2xl sm:p-6"
        >
          {/* HEADER */}

          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-[var(--heading)]">
                {customer ? "Edit Customer" : "Add New Customer"}
              </h2>

              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                {customer
                  ? "Update customer profile information."
                  : "Create a new customer profile for your boutique."}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2.5 text-[var(--heading)] transition hover:bg-[var(--light-beige)]"
              aria-label="Close form"
            >
              <X size={19} />
            </button>
          </div>

          {/* CUSTOMER PROFILE */}

          <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex items-center gap-2">
              <UserRound size={19} className="text-[var(--primary)]" />

              <h3 className="font-semibold text-[var(--heading)]">
                Customer Profile
              </h3>
            </div>

            <div className="flex flex-col items-center gap-4 sm:flex-row">
              <div className="flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[var(--border)] bg-[var(--light-beige)]">
                {form.avatar ? (
                  <img
                    src={form.avatar}
                    alt="Customer profile preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <UserRound size={38} className="text-[var(--primary)]" />
                )}
              </div>

              <div className="text-center sm:text-left">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-2.5 text-sm font-medium text-[var(--heading)] transition hover:bg-[var(--light-beige)]">
                  <Camera size={17} />
                  Upload Profile Image
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    className="hidden"
                  />
                </label>

                <p className="mt-2 text-xs text-[var(--text-secondary)]">
                  Select an image from your device. Maximum size: 1 MB.
                </p>

                {avatarError && (
                  <p className="mt-2 text-xs text-red-600">{avatarError}</p>
                )}
              </div>
            </div>
          </section>

          {/* PERSONAL INFORMATION */}

          <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
            <div className="mb-6 flex items-center gap-2">
              <UserRound size={19} className="text-[var(--primary)]" />

              <h3 className="font-semibold text-[var(--heading)]">
                Personal Information
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label className="text-sm font-medium text-[var(--heading)]">
                  Full Name <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  value={form.name}
                  onChange={(event) => set("name", event.target.value)}
                  placeholder="Enter customer full name"
                  className={`${inputClass} mt-2`}
                  required
                />
              </div>

              <div>
                <label className="text-sm font-medium text-[var(--heading)]">
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={17}
                    className="absolute left-4 top-[22px] text-[var(--text-secondary)]"
                  />

                  <input
                    type="email"
                    value={form.email}
                    onChange={(event) => set("email", event.target.value)}
                    placeholder="customer@example.com"
                    className={`${inputClass} mt-2 pl-11`}
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-[var(--heading)]">
                  Phone Number <span className="text-red-500">*</span>
                </label>

                <div className="relative">
                  <Phone
                    size={17}
                    className="absolute left-4 top-[22px] text-[var(--text-secondary)]"
                  />

                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(event) => set("phone", event.target.value)}
                    placeholder="+93 70 123 4567"
                    className={`${inputClass} mt-2 pl-11`}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-[var(--heading)]">
                  City
                </label>

                <input
                  type="text"
                  value={form.city}
                  onChange={(event) => set("city", event.target.value)}
                  placeholder="Enter city"
                  className={`${inputClass} mt-2`}
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-sm font-medium text-[var(--heading)]">
                  Address
                </label>

                <div className="relative">
                  <MapPin
                    size={17}
                    className="absolute left-4 top-[22px] text-[var(--text-secondary)]"
                  />

                  <input
                    type="text"
                    value={form.address}
                    onChange={(event) => set("address", event.target.value)}
                    placeholder="Enter complete address"
                    className={`${inputClass} mt-2 pl-11`}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* CUSTOMER CLASSIFICATION */}

          <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
            <div className="mb-6 flex items-center gap-2">
              <Users size={19} className="text-[var(--primary)]" />

              <h3 className="font-semibold text-[var(--heading)]">
                Customer Classification
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label className="text-sm font-medium text-[var(--heading)]">
                  Customer Status
                </label>

                <select
                  value={form.status}
                  onChange={(event) => set("status", event.target.value)}
                  className={`${inputClass} mt-2`}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                  <option value="Blocked">Blocked</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-[var(--heading)]">
                  Customer Segment
                </label>

                <select
                  value={form.segment}
                  onChange={(event) => set("segment", event.target.value)}
                  className={`${inputClass} mt-2`}
                >
                  <option value="Regular">Regular</option>
                  <option value="VIP">VIP</option>
                  <option value="New">New</option>
                </select>
              </div>
            </div>
          </section>

          {/* PURCHASE INFORMATION */}

          <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex items-center gap-2">
              <ShoppingBag size={19} className="text-[var(--primary)]" />

              <h3 className="font-semibold text-[var(--heading)]">
                Purchase Information
              </h3>
            </div>

            <CustomerPurchaseSection
              enabled={purchaseEnabled}
              onToggle={setPurchaseEnabled}
              purchaseData={purchaseData}
              onChange={(nextData) =>
                setPurchaseData((previous) => ({
                  ...previous,
                  ...nextData,
                }))
              }
              dresses={dresses}
              editingPurchase={false}
              availableStock={availableStock}
            />
          </section>

          {/* CUSTOMER NOTES */}

          <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex items-center gap-2">
              <FileText size={19} className="text-[var(--primary)]" />

              <h3 className="font-semibold text-[var(--heading)]">
                Customer Notes
              </h3>
            </div>

            <label className="text-sm font-medium text-[var(--heading)]">
              Additional Notes
            </label>

            <textarea
              value={form.notes}
              onChange={(event) => set("notes", event.target.value)}
              rows={4}
              placeholder="Add customer notes or other important information..."
              className={`${inputClass} mt-2 resize-y`}
            />
          </section>

          {/* ACTIONS */}

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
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
              {customer ? "Save Changes" : "Save Customer"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// --------------------------------------------------
// MAIN STAFF CUSTOMERS PAGE
// --------------------------------------------------

export default function MyCustomersPage() {
  const navigate = useNavigate();

  const { dresses = [] } = useDresses();
  const { createOrder, removeOrder } = useOrders();

  const baseRows = useMemo(() => {
    const orders = getOrders();

    return getSharedCustomers().map((customer) =>
      mapCustomerRow(customer, orders),
    );
  }, []);

  const [rows, setRows] = useState(baseRows);

  useEffect(() => {
    const syncCustomers = () => {
      const orders = getOrders();

      setRows(
        getSharedCustomers().map((customer) =>
          mapCustomerRow(customer, orders),
        ),
      );
    };

    return subscribeCustomers(syncCustomers);
  }, []);

  const [search, setSearch] = useState("");
  const [type, setType] = useState("All Types");
  const [status, setStatus] = useState("All Statuses");
  const [sort, setSort] = useState("Newest");
  const [pageSize, setPageSize] = useState("5");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);
  const [editing, setEditing] = useState(null);
  const [adding, setAdding] = useState(false);
  const [menuId, setMenuId] = useState(null);
  const [dateFilter, setDateFilter] = useState("");
  const [ordersFilter, setOrdersFilter] = useState("All Orders");
  const [statsRange, setStatsRange] = useState("This Month");
  const [topSort, setTopSort] = useState("spending");
  const [notice, setNotice] = useState("");
  const [selectedCustomerIds, setSelectedCustomerIds] = useState([]);

  const currentDate = new Date();

  const stats = [
    {
      label: "Total Customers",
      value: rows.length,
      icon: Users,
      note: "Registered customers",
    },
    {
      label: "Active Customers",
      value: rows.filter((customer) => customer.status === "Active").length,
      icon: UserCheck,
      note: "Currently active",
    },
    {
      label: "VIP Customers",
      value: rows.filter((customer) => customer.type === "VIP").length,
      icon: Crown,
      note: "VIP customer segment",
    },
    {
      label: "New This Month",
      value: rows.filter((customer) => {
        if (!customer.joined) return false;

        const date = new Date(`${customer.joined}T00:00:00`);

        return (
          date.getMonth() === currentDate.getMonth() &&
          date.getFullYear() === currentDate.getFullYear()
        );
      }).length,
      icon: UserPlus,
      note: "Recently registered",
    },
  ];

  const filtered = useMemo(() => {
    let list = rows.filter((customer) =>
      `${customer.name} ${customer.email} ${customer.phone} ${customer.id}`
        .toLowerCase()
        .includes(search.toLowerCase()),
    );

    if (type !== "All Types") {
      list = list.filter((customer) => customer.type === type);
    }

    if (status !== "All Statuses") {
      list = list.filter((customer) => customer.status === status);
    }

    if (dateFilter) {
      list = list.filter((customer) => customer.joined >= dateFilter);
    }

    if (ordersFilter === "0-2 Orders") {
      list = list.filter(
        (customer) => customer.orders >= 0 && customer.orders <= 2,
      );
    }

    if (ordersFilter === "3-5 Orders") {
      list = list.filter(
        (customer) => customer.orders >= 3 && customer.orders <= 5,
      );
    }

    if (ordersFilter === "6+ Orders") {
      list = list.filter((customer) => customer.orders >= 6);
    }

    return [...list].sort((a, b) => {
      if (sort === "Oldest") {
        return new Date(a.joined) - new Date(b.joined);
      }

      if (sort === "Name A-Z") {
        return a.name.localeCompare(b.name);
      }

      if (sort === "Name Z-A") {
        return b.name.localeCompare(a.name);
      }

      if (sort === "Most Orders") {
        return (b.orders || 0) - (a.orders || 0);
      }

      if (sort === "Highest Spending") {
        return (b.spent || 0) - (a.spent || 0);
      }

      return new Date(b.joined) - new Date(a.joined);
    });
  }, [rows, search, type, status, sort, dateFilter, ordersFilter]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / Number(pageSize)));

  const visible = filtered.slice(
    (page - 1) * Number(pageSize),
    page * Number(pageSize),
  );

  const selectedRows = filtered.filter((customer) =>
    selectedCustomerIds.includes(customer.id),
  );

  const visibleIds = visible.map((customer) => customer.id);

  const allVisibleSelected =
    visibleIds.length > 0 &&
    visibleIds.every((id) => selectedCustomerIds.includes(id));

  const toggleCustomer = (id) => {
    setSelectedCustomerIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  const toggleAllVisible = () => {
    setSelectedCustomerIds((current) =>
      allVisibleSelected
        ? current.filter((id) => !visibleIds.includes(id))
        : [...new Set([...current, ...visibleIds])],
    );
  };

  const totalSpent = rows.reduce(
    (sum, customer) => sum + (Number(customer.spent) || 0),
    0,
  );

  // --------------------------------------------------
  // SAVE CUSTOMER + OPTIONAL PURCHASE
  // --------------------------------------------------

  const saveCustomer = (form) => {
    const name = String(form.name || "").trim();

    const email = String(form.email || "")
      .trim()
      .toLowerCase();

    const phone = String(form.phone || "").trim();

    const phoneDigits = phone.replace(/\D/g, "");

    if (!name) {
      setNotice("Customer name is required.");
      return false;
    }

    if (
      !phone ||
      !/^[+]?[\d\s().-]+$/.test(phone) ||
      phoneDigits.length < 7 ||
      phoneDigits.length > 15
    ) {
      setNotice("Please enter a valid phone number.");
      return false;
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setNotice("Please enter a valid email address.");
      return false;
    }

    const duplicate = getSharedCustomers().some(
      (customer) =>
        ((email &&
          String(customer.email || "")
            .trim()
            .toLowerCase() === email) ||
          (phoneDigits &&
            String(customer.phone || "").replace(/\D/g, "") === phoneDigits)) &&
        String(customer.id) !== String(editing?.id || ""),
    );

    if (duplicate) {
      setNotice("A customer with this email or phone number already exists.");
      return false;
    }

    const segment = ["Regular", "VIP", "New"].includes(form.segment)
      ? form.segment
      : "Regular";

    const customerId = editing?.id || `CUS-${Date.now()}`;

    const customerData = {
      name,
      email,
      phone,
      city: String(form.city || "").trim(),
      address: String(form.address || "").trim(),
      status: form.status || "Active",
      segment,
      notes: String(form.notes || "").trim(),
      avatar: form.avatar || "",
    };

    // Editing existing customer: keep the existing edit logic.
    if (editing) {
      updateCustomers((previous) =>
        previous.map((customer) =>
          String(customer.id) === String(editing.id)
            ? {
                ...customer,
                ...customerData,

                activities: [
                  ...(Array.isArray(customer.activities)
                    ? customer.activities
                    : []),
                  {
                    id: `ACT-${Date.now()}`,
                    title: "Customer profile updated",
                    action: "Updated customer details",
                    description: "Customer information was updated by staff.",
                    date: new Date().toISOString(),
                    type: "profile",
                  },
                ],
              }
            : customer,
        ),
      );

      logStaffActivity(`Customer "${name}" updated.`, "customer");
    } else {
      // New customer with optional purchase.
      let createdOrder = null;
      let selectedDress = null;
      let originalStock = null;
      let purchaseQuantity = 0;
      let purchaseTotal = 0;
      let purchaseRecord = null;

      try {
        if (form.purchaseEnabled) {
          const purchase = form.purchaseData || {};

          if (!purchase.dressId) {
            setNotice("Please select a dress for the purchase.");
            return false;
          }

          selectedDress = getDressById(purchase.dressId);

          if (!selectedDress) {
            setNotice("The selected dress could not be found.");
            return false;
          }

          const sizeQuantities =
            purchase.sizeQuantities &&
            typeof purchase.sizeQuantities === "object"
              ? Object.values(purchase.sizeQuantities)
                  .map(Number)
                  .filter(
                    (quantity) => Number.isFinite(quantity) && quantity > 0,
                  )
              : [];

          purchaseQuantity =
            sizeQuantities.length > 0
              ? sizeQuantities.reduce((sum, quantity) => sum + quantity, 0)
              : Number(purchase.quantity || 0);

          const price = Number(purchase.price);

          if (!Number.isInteger(purchaseQuantity) || purchaseQuantity < 1) {
            setNotice("Please enter a valid purchase quantity.");
            return false;
          }

          if (!Number.isFinite(price) || price < 0) {
            setNotice("Please enter a valid purchase price.");
            return false;
          }

          if (!purchase.purchaseDate) {
            setNotice("Please select the purchase date.");
            return false;
          }

          originalStock = Number(
            selectedDress.quantity ?? selectedDress.stock ?? 0,
          );

          if (purchaseQuantity > originalStock) {
            setNotice(
              `Insufficient stock. Available quantity: ${originalStock}.`,
            );
            return false;
          }

          purchaseTotal = price * purchaseQuantity;

          const size = purchase.size || "";
          const color = purchase.color || "";
          const category = purchase.category || selectedDress.category || "";

          // Deduct stock before creating the order.
          updateDressQuantity(
            selectedDress.id,
            originalStock - purchaseQuantity,
            "SALE",
            `Customer purchase for ${name}`,
          );

          const orderNumber = `ORD-${Date.now()}`;

          createdOrder = createOrder({
            orderNumber,
            customerId,
            customerName: name,
            customerEmail: email,
            customerPhone: phone,
            orderType: "In-Store",
            purchaseDate: purchase.purchaseDate,
            dressId: selectedDress.id,
            dressName: selectedDress.name,
            category,
            color,
            size,
            sizes: purchase.sizeQuantities || {},
            quantity: purchaseQuantity,
            price,
            subtotal: purchaseTotal,
            discount: 0,
            total: purchaseTotal,
            paymentMethod: purchase.paymentMethod || "Cash",
            paymentStatus: "Paid",
            orderStatus: "Completed",
            notes: "In-store purchase registered with customer profile.",
            items: [
              {
                dressId: selectedDress.id,
                dressName: selectedDress.name,
                category,
                color,
                size,
                sizes: purchase.sizeQuantities || {},
                quantity: purchaseQuantity,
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
              `Rollback failed customer purchase for ${name}`,
            );

            setNotice("Could not create the purchase order.");
            return false;
          }

          purchaseRecord = {
            orderId: createdOrder.id,
            orderStorageId: createdOrder.id,
            item: selectedDress.name,
            dressId: selectedDress.id,
            category,
            color,
            size,
            sizes: purchase.sizeQuantities || {},
            date: purchase.purchaseDate,
            amount: purchaseTotal,
            quantity: purchaseQuantity,
            status: "Completed",
          };
        }

        const newCustomer = {
          id: customerId,
          ...customerData,
          joinDate: new Date().toISOString().slice(0, 10),
          totalOrders: createdOrder ? 1 : 0,
          totalSpent: createdOrder ? purchaseTotal : 0,
          purchases: purchaseRecord ? [purchaseRecord] : [],
          activities: [
            {
              id: `ACT-${Date.now()}`,
              title: "Customer registered",
              action: "Added new customer",
              description: "Customer profile was created by staff.",
              date: new Date().toISOString(),
              type: "profile",
            },
            ...(purchaseRecord
              ? [
                  {
                    id: `ACT-PURCHASE-${Date.now()}`,
                    title: "Purchase registered",
                    action: "Created an in-store purchase",
                    description: `Purchased ${selectedDress.name} (${purchaseQuantity} items).`,
                    date: new Date().toISOString(),
                    type: "purchase",
                  },
                ]
              : []),
          ],
        };

        updateCustomers((previous) => [newCustomer, ...previous]);

        logStaffActivity(`Customer "${name}" added.`, "customer");

        notifyCustomerRegistered({ customer: name });
      } catch (error) {
        console.error("Error saving customer and purchase:", error);

        // Roll back stock and remove the created order if necessary.
        if (selectedDress && originalStock !== null) {
          updateDressQuantity(
            selectedDress.id,
            originalStock,
            "ORDER_ROLLBACK",
            `Rollback customer purchase for ${name}`,
          );
        }

        if (createdOrder?.id && removeOrder) {
          removeOrder(createdOrder.id);
        }

        setNotice("Could not save the customer or purchase. Please try again.");

        return false;
      }
    }

    setEditing(null);
    setAdding(false);
    setSelected(null);

    setNotice(
      editing
        ? "Customer updated successfully."
        : "Customer added successfully.",
    );

    return true;
  };

  // --------------------------------------------------
  // EXPORT CSV
  // --------------------------------------------------

  const exportCsv = (
    customersToExport = filtered,
    filename = "staff-customers-preview.csv",
  ) => {
    if (!customersToExport.length) {
      setNotice("There are no customers to export.");
      return;
    }

    const headers = [
      "Customer ID",
      "Name",
      "Email",
      "Phone",
      "Type",
      "Orders",
      "Spent",
      "Status",
      "Registration Date",
    ];

    const values = customersToExport.map((customer) => [
      customer.id,
      customer.name,
      customer.email,
      customer.phone,
      customer.type,
      customer.orders,
      customer.spent,
      customer.status,
      customer.joined,
    ]);

    const csv = [headers, ...values]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(","),
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = filename;

    a.click();

    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const resetFilters = () => {
    setSearch("");
    setType("All Types");
    setStatus("All Statuses");
    setSort("Newest");
    setDateFilter("");
    setOrdersFilter("All Orders");
    setPage(1);
  };

  const copyCustomerPhone = (customer) => {
    const phone = customer?.phone || "";

    if (!phone) {
      setNotice("No phone number available.");
      setMenuId(null);
      return;
    }

    if (navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(phone)
        .then(() => setNotice("Phone number copied."))
        .catch(() => setNotice("Could not copy the phone number."));
    } else {
      setNotice("Clipboard is not available in this browser.");
    }

    setMenuId(null);
  };

  const viewCustomerOrders = (customer) => {
    setSelected(customer);
    setMenuId(null);
  };

  // --------------------------------------------------
  // PAGE
  // --------------------------------------------------

  return (
    <div className="space-y-6 pt-4">
      <StaffPageHeader
        title={
          <span className="inline-flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-xl bg-[#e9ede5] text-[#5f6f5c]">
              <Users size={22} />
            </span>
            Customers
          </span>
        }
        subtitle="Manage customer relationships, preferences and service information."
        action={
          <div className="flex flex-wrap gap-2">
            <button
              onClick={exportCsv}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm font-semibold"
            >
              <Download size={16} />
              Export Customers
            </button>

            <button
              onClick={() => setAdding(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#5f6f5c] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#465742]"
            >
              <Plus size={17} />
              Add New Customer
            </button>
          </div>
        }
      />

      {notice && (
        <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          <span className="flex items-center gap-2">
            <CheckCircle2 size={16} />
            {notice}
          </span>

          <button onClick={() => setNotice("")}>
            <X size={15} />
          </button>
        </div>
      )}

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <StatCard key={item.label} item={item} />
        ))}
      </section>

      {/* CUSTOMER DIRECTORY FILTERS */}

      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-bold text-[var(--heading)]">
              Customer Directory
            </h2>

            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Search, filter and review customer records.
            </p>
          </div>

          <span className="rounded-full bg-[#e9ede5] px-3 py-1 text-xs font-semibold text-[#52664e]">
            {filtered.length} customers
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          <div className="relative sm:col-span-2 xl:col-span-2">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
            />

            <input
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Search name, email, phone or ID..."
              className={`${inputClass} pl-9`}
            />
          </div>

          <select
            value={type}
            onChange={(event) => {
              setType(event.target.value);
              setPage(1);
            }}
            className={inputClass}
          >
            <option>All Types</option>
            <option>Regular</option>
            <option>Premium</option>
            <option>VIP</option>
          </select>

          <select
            value={status}
            onChange={(event) => {
              setStatus(event.target.value);
              setPage(1);
            }}
            className={inputClass}
          >
            <option>All Statuses</option>
            <option>Active</option>
            <option>Pending</option>
            <option>Inactive</option>
            <option>Blocked</option>
          </select>

          <select
            value={ordersFilter}
            onChange={(event) => {
              setOrdersFilter(event.target.value);
              setPage(1);
            }}
            className={inputClass}
          >
            <option>All Orders</option>
            <option>0-2 Orders</option>
            <option>3-5 Orders</option>
            <option>6+ Orders</option>
          </select>

          <select
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            className={inputClass}
          >
            <option>Newest</option>
            <option>Oldest</option>
            <option>Name A-Z</option>
            <option>Name Z-A</option>
            <option>Most Orders</option>
            <option>Highest Spending</option>
          </select>
        </div>

        <div className="mt-3 flex flex-wrap items-end gap-3">
          <Field label="Registered From">
            <input
              type="date"
              value={dateFilter}
              onChange={(event) => {
                setDateFilter(event.target.value);
                setPage(1);
              }}
              className={inputClass}
            />
          </Field>

          <button
            onClick={resetFilters}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-3.5 py-2.5 text-xs font-semibold"
          >
            <RotateCcw size={14} />
            Reset Filters
          </button>
        </div>
      </section>

      {/* ALL CUSTOMERS TABLE */}

      <section
        id="customer-directory"
        className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] p-4">
          <div>
            <h2 className="font-bold">All Customers</h2>

            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Customer information and account overview
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {selectedRows.length > 0 && (
              <>
                <span className="text-xs text-[var(--text-secondary)]">
                  {selectedRows.length} selected
                </span>

                <button
                  onClick={() =>
                    exportCsv(selectedRows, "staff-selected-customers.csv")
                  }
                  className="inline-flex items-center gap-2 rounded-lg bg-[#e9ede5] px-3 py-2 text-xs font-semibold text-[#465742]"
                >
                  <Download size={14} />
                  Export Selected
                </button>

                <button
                  onClick={() => setSelectedCustomerIds([])}
                  className="rounded-lg border border-[var(--border)] px-3 py-2 text-xs font-semibold"
                >
                  Clear Selection
                </button>
              </>
            )}

            <button
              onClick={exportCsv}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-3 py-2 text-xs font-semibold"
            >
              <Download size={14} />
              Export CSV
            </button>
          </div>
        </div>

        <StaffCustomersTable
          customers={visible}
          selectedCustomerIds={selectedCustomerIds}
          allVisibleSelected={allVisibleSelected}
          onToggleAll={toggleAllVisible}
          onToggleCustomer={toggleCustomer}
          onView={(customer) => {
            setSelected(customer);
            setMenuId(null);
          }}
          onEdit={setEditing}
          onMore={(customer) =>
            setMenuId((current) =>
              String(current) === String(customer.id) ? null : customer.id,
            )
          }
          menuId={menuId}
          onCopyPhone={copyCustomerPhone}
          onViewOrders={viewCustomerOrders}
          onCloseMore={() => setMenuId(null)}
          onAdd={() => setAdding(true)}
          hasFilters={Boolean(
            search ||
            type !== "All Types" ||
            status !== "All Statuses" ||
            dateFilter ||
            ordersFilter !== "All Orders",
          )}
        />

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] p-4">
          <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
            <span>Rows per page</span>

            <select
              value={pageSize}
              onChange={(event) => {
                setPageSize(event.target.value);
                setPage(1);
              }}
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2 py-1.5"
            >
              <option>5</option>
              <option>10</option>
              <option>20</option>
              <option>50</option>
            </select>

            <span>
              Showing {filtered.length ? (page - 1) * Number(pageSize) + 1 : 0}-
              {Math.min(page * Number(pageSize), filtered.length)} of{" "}
              {filtered.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              disabled={page <= 1}
              onClick={() => setPage((previous) => previous - 1)}
              className="rounded-lg border border-[var(--border)] p-2 disabled:opacity-30"
            >
              <ChevronLeft size={15} />
            </button>

            <span className="text-xs">
              Page {page} of {pageCount}
            </span>

            <button
              disabled={page >= pageCount}
              onClick={() => setPage((previous) => previous + 1)}
              className="rounded-lg border border-[var(--border)] p-2 disabled:opacity-30"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* TOP CUSTOMERS + QUICK ACTIONS */}

      <section className="grid gap-5 xl:grid-cols-3">
        {/* TOP CUSTOMERS */}
        <TopCustomers
          customers={rows}
          sortBy={topSort}
          onSortChange={setTopSort}
          onView={(customer) => {
            setSelected(customer);
            setMenuId(null);
          }}
          className="xl:col-span-2"
        />

        {/* QUICK ACTIONS */}
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Sparkles size={18} className="text-[#9b824d]" />
            <h2 className="font-bold text-[var(--heading)]">Quick Actions</h2>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => {
                resetFilters();

                document
                  .getElementById("customer-directory")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="flex w-full items-center gap-3 rounded-xl border border-[var(--border)] p-3 text-left transition hover:bg-[var(--background)]"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#e9ede5] text-[#5f6f5c]">
                <Users size={18} />
              </span>

              <span>
                <b className="block text-sm text-[var(--heading)]">
                  Customer List
                </b>
                <small className="text-xs text-[var(--text-secondary)]">
                  Browse all customers
                </small>
              </span>
            </button>

            <button
              onClick={() => setAdding(true)}
              className="flex w-full items-center gap-3 rounded-xl border border-[var(--border)] p-3 text-left transition hover:bg-[var(--background)]"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#f6edda] text-[#98702d]">
                <UserPlus size={18} />
              </span>

              <span>
                <b className="block text-sm text-[var(--heading)]">
                  Add Customer
                </b>
                <small className="text-xs text-[var(--text-secondary)]">
                  Create a customer profile
                </small>
              </span>
            </button>

            <button
              onClick={() => navigate("/staff/customers/reports")}
              className="flex w-full items-center gap-3 rounded-xl border border-[var(--border)] p-3 text-left transition hover:bg-[var(--background)]"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#f0ece5] text-[#8a7556]">
                <BarChart3 size={18} />
              </span>

              <span>
                <b className="block text-sm text-[var(--heading)]">
                  Customer Reports
                </b>
                <small className="text-xs text-[var(--text-secondary)]">
                  View customer insights
                </small>
              </span>
            </button>
          </div>

          <p className="mt-4 border-t border-[var(--border)] pt-3 text-xs text-[var(--text-secondary)]">
            Total spending shown in this preview: ${totalSpent.toLocaleString()}
          </p>
        </div>
      </section>

      {/* CUSTOMER DETAILS */}

      {selected && (
        <CustomerDetailsDrawer
          customer={selected}
          orders={getOrders().filter((order) =>
            orderMatchesCustomer(order, selected),
          )}
          rentals={getRentals().filter((rental) => {
            const rentalCustomer =
              rental.customerName ||
              rental.customer?.name ||
              rental.customer ||
              "";

            const rentalCustomerId =
              rental.customerId ||
              rental.customer?.id ||
              rental.customer?.customerId;

            if (rentalCustomerId) {
              return String(rentalCustomerId) === String(selected.id);
            }

            return (
              String(rentalCustomer).trim().toLowerCase() ===
              String(selected.name || "")
                .trim()
                .toLowerCase()
            );
          })}
          activities={
            Array.isArray(selected.activities) ? selected.activities : []
          }
          onClose={() => setSelected(null)}
          onEdit={(customer) => {
            setSelected(null);
            setEditing(customer);
          }}
        />
      )}

      {/* EDIT / ADD CUSTOMER */}

      {editing ? (
        <EditCustomerModal
          customer={editing}
          onClose={() => setEditing(null)}
          onSave={(form) => {
            if (saveCustomer(form)) {
              setEditing(null);
            }
          }}
        />
      ) : adding ? (
        <CustomerModal
          customer={null}
          dresses={dresses}
          availableStock={undefined}
          onClose={() => setAdding(false)}
          onSave={(form) => {
            if (saveCustomer(form)) {
              setAdding(false);
            }
          }}
        />
      ) : null}
    </div>
  );
}
