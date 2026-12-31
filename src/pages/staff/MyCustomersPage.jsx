import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Users,
  UserCheck,
  Crown,
  UserPlus,
  Search,
  SlidersHorizontal,
  Download,
  Plus,
  MoreHorizontal,
  Eye,
  Pencil,
  Phone,
  Mail,
  MapPin,
  CalendarDays,
  ShoppingBag,
  Heart,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  FileText,
  BarChart3,
  Clock,
  Activity,
  MessageCircle,
  Copy,
  Filter,
  RotateCcw,
  Sparkles,
  TrendingUp,
  Package,
  Star,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import {
  getCustomers as getSharedCustomers,
  updateCustomers,
  subscribeCustomers,
} from "../../data/customerStore";
import { getOrders } from "../../services/storage/orderStorage";
import { notifyCustomerRegistered } from "../../services/notificationEvents";
import { getRentals, logStaffActivity } from "../../services/staffService";
import StaffPageHeader from "../../components/staff-panel/common/StaffPageHeader";
import StaffCustomersTable from "../../components/staff-panel/customers/StaffCustomersTable";
import TopCustomers from "../../components/staff-panel/customers/TopCustomers";
import CustomerStatistics from "../../components/staff-panel/customers/CustomerStatistics";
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
      className={`${large ? "size-14" : "size-10"} grid shrink-0 place-items-center overflow-hidden rounded-full bg-[#e9ede5] font-semibold text-[#52664e]`}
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
  "w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--heading)] outline-none transition focus:border-[#8b9a82]";

function CustomerModal({ customer, onClose, onSave }) {
  const [form, setForm] = useState(
    customer || {
      name: "",
      email: "",
      phone: "",
      address: "",
      type: "Regular",
      notes: "",
    },
  );
  const [avatarError, setAvatarError] = useState("");
  const set = (key, value) => setForm((old) => ({ ...old, [key]: value }));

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
  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-black/40 px-4 pb-4"
      style={{ paddingTop: "74px" }}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSave(form);
        }}
        className="mb-4 w-full max-w-xl rounded-2xl bg-[var(--surface)] p-5 shadow-2xl sm:p-6"
      >
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-[var(--heading)]">
              {customer ? "Edit Customer" : "Add New Customer"}
            </h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Enter customer information below.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-[var(--background)]"
          >
            <X size={19} />
          </button>
        </div>
        <div className="mb-5 flex items-center gap-3 rounded-xl bg-[var(--background)] p-3">
          <Avatar
            name={form.name || "New Customer"}
            avatar={form.avatar}
            large
          />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold">Customer profile photo</p>
            <p className="mb-2 text-xs text-[var(--text-secondary)]">
              Choose an image up to 1 MB.
            </p>
            <label className="inline-flex cursor-pointer items-center rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-semibold">
              Choose Photo
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={handleAvatarChange}
              />
            </label>
            {avatarError && (
              <p className="mt-2 text-xs text-red-600">{avatarError}</p>
            )}
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full Name">
            <input
              required
              className={inputClass}
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="Customer name"
            />
          </Field>
          <Field label="Email Address">
            <input
              type="email"
              className={inputClass}
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
              placeholder="name@example.com"
            />
          </Field>
          <Field label="Phone Number">
            <input
              required
              className={inputClass}
              value={form.phone}
              onChange={(e) => set("phone", e.target.value)}
              placeholder="+93 ..."
            />
          </Field>
          <Field label="Customer Type">
            <select
              className={inputClass}
              value={form.type}
              onChange={(e) => set("type", e.target.value)}
            >
              <option>Regular</option>
              <option>Premium</option>
              <option>VIP</option>
            </select>
          </Field>
          <div className="sm:col-span-2">
            <Field label="Address">
              <input
                className={inputClass}
                value={form.address || ""}
                onChange={(e) => set("address", e.target.value)}
                placeholder="City, Country"
              />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field label="Notes">
              <textarea
                rows="3"
                className={inputClass}
                value={form.notes || ""}
                onChange={(e) => set("notes", e.target.value)}
                placeholder="Additional customer notes..."
              />
            </Field>
          </div>
          <div className="sm:col-span-2 rounded-xl border border-[var(--border)] p-4">
            <h3 className="mb-3 text-sm font-semibold">Customer Preferences</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Favorite Colors">
                <input
                  className={inputClass}
                  value={
                    Array.isArray(form.colors)
                      ? form.colors.join(", ")
                      : form.colors || ""
                  }
                  onChange={(e) =>
                    set(
                      "colors",
                      e.target.value
                        .split(",")
                        .map((v) => v.trim())
                        .filter(Boolean),
                    )
                  }
                  placeholder="Ivory, Champagne, Black"
                />
              </Field>
              <Field label="Preferred Sizes">
                <input
                  className={inputClass}
                  value={
                    Array.isArray(form.sizes)
                      ? form.sizes.join(", ")
                      : form.sizes || ""
                  }
                  onChange={(e) =>
                    set(
                      "sizes",
                      e.target.value
                        .split(",")
                        .map((v) => v.trim())
                        .filter(Boolean),
                    )
                  }
                  placeholder="S, M, L"
                />
              </Field>
              <Field label="Preferred Categories">
                <input
                  className={inputClass}
                  value={
                    Array.isArray(form.categories)
                      ? form.categories.join(", ")
                      : form.categories || ""
                  }
                  onChange={(e) =>
                    set(
                      "categories",
                      e.target.value
                        .split(",")
                        .map((v) => v.trim())
                        .filter(Boolean),
                    )
                  }
                  placeholder="Bridal, Evening Wear"
                />
              </Field>
              <Field label="Preferred Style">
                <input
                  className={inputClass}
                  value={form.style || ""}
                  onChange={(e) => set("style", e.target.value)}
                  placeholder="Classic, Modern, Minimal"
                />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Special Requirements">
                  <textarea
                    rows="2"
                    className={inputClass}
                    value={form.specialRequirements || ""}
                    onChange={(e) => set("specialRequirements", e.target.value)}
                    placeholder="Alterations, fitting needs, or other requirements..."
                  />
                </Field>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm"
          >
            Cancel
          </button>
          <button className="rounded-xl bg-[#5f6f5c] px-5 py-2.5 text-sm font-semibold text-white">
            {customer ? "Save Changes" : "Add Customer"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default function MyCustomersPage() {
  const navigate = useNavigate();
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
    let list = rows.filter((c) =>
      `${c.name} ${c.email} ${c.phone} ${c.id}`
        .toLowerCase()
        .includes(search.toLowerCase()),
    );
    if (type !== "All Types") list = list.filter((c) => c.type === type);
    if (status !== "All Statuses")
      list = list.filter((c) => c.status === status);
    if (dateFilter) list = list.filter((c) => c.joined >= dateFilter);
    if (ordersFilter === "0-2 Orders")
      list = list.filter((c) => c.orders >= 0 && c.orders <= 2);
    if (ordersFilter === "3-5 Orders")
      list = list.filter((c) => c.orders >= 3 && c.orders <= 5);
    if (ordersFilter === "6+ Orders") list = list.filter((c) => c.orders >= 6);
    return [...list].sort((a, b) => {
      if (sort === "Oldest") return new Date(a.joined) - new Date(b.joined);
      if (sort === "Name A-Z") return a.name.localeCompare(b.name);
      if (sort === "Name Z-A") return b.name.localeCompare(a.name);
      if (sort === "Most Orders") return (b.orders || 0) - (a.orders || 0);
      if (sort === "Highest Spending") return (b.spent || 0) - (a.spent || 0);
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

    const segment =
      form.type === "VIP" ? "VIP" : form.type === "Premium" ? "New" : "Regular";

    if (editing) {
      updateCustomers((previous) =>
        previous.map((customer) =>
          String(customer.id) === String(editing.id)
            ? {
                ...customer,
                name: String(form.name || "").trim(),
                email,
                phone: String(form.phone || "").trim(),
                address: String(form.address || "").trim(),
                segment,
                notes: String(form.notes || "").trim(),
                avatar: form.avatar || "",
                colors: form.colors || [],
                sizes: form.sizes || [],
                categories: form.categories || [],
                style: String(form.style || "").trim(),
                specialRequirements: String(
                  form.specialRequirements || "",
                ).trim(),
                activities: [
                  ...(Array.isArray(customer.activities)
                    ? customer.activities
                    : []),
                  {
                    id: `ACT-${Date.now()}`,
                    title: "Customer profile updated",
                    action: "Updated customer details",
                    description:
                      "Customer information and preferences were updated by staff.",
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
      updateCustomers((previous) => [
        {
          id: `CUS-${Date.now()}`,
          name: String(form.name || "").trim(),
          email,
          phone: String(form.phone || "").trim(),
          address: String(form.address || "").trim(),
          city: "",
          status: "Active",
          segment,
          joinDate: new Date().toISOString().slice(0, 10),
          totalOrders: 0,
          totalSpent: 0,
          avatar: form.avatar || "",
          notes: String(form.notes || "").trim(),
          colors: form.colors || [],
          sizes: form.sizes || [],
          categories: form.categories || [],
          style: String(form.style || "").trim(),
          specialRequirements: String(form.specialRequirements || "").trim(),
          purchases: [],
          activities: [],
        },
        ...previous,
      ]);
      logStaffActivity(`Customer "${name}" added.`, "customer");
      notifyCustomerRegistered({ customer: String(form.name || "").trim() });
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
    const values = customersToExport.map((c) => [
      c.id,
      c.name,
      c.email,
      c.phone,
      c.type,
      c.orders,
      c.spent,
      c.status,
      c.joined,
    ]);
    const csv = [headers, ...values]
      .map((row) =>
        row.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(","),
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
              <Download size={16} /> Export Customers
            </button>
            <button
              onClick={() => setAdding(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#5f6f5c] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#465742]"
            >
              <Plus size={17} /> Add New Customer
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
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search name, email, phone or ID..."
              className={`${inputClass} pl-9`}
            />
          </div>
          <select
            value={type}
            onChange={(e) => {
              setType(e.target.value);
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
            onChange={(e) => {
              setStatus(e.target.value);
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
            onChange={(e) => {
              setOrdersFilter(e.target.value);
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
            onChange={(e) => setSort(e.target.value)}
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
              onChange={(e) => {
                setDateFilter(e.target.value);
                setPage(1);
              }}
              className={inputClass}
            />
          </Field>
          <button
            onClick={resetFilters}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-3.5 py-2.5 text-xs font-semibold"
          >
            <RotateCcw size={14} /> Reset Filters
          </button>
        </div>
      </section>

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
                  <Download size={14} /> Export Selected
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
              <Download size={14} /> Export CSV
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
              onChange={(e) => {
                setPageSize(e.target.value);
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
              onClick={() => setPage((p) => p - 1)}
              className="rounded-lg border border-[var(--border)] p-2 disabled:opacity-30"
            >
              <ChevronLeft size={15} />
            </button>
            <span className="text-xs">
              Page {page} of {pageCount}
            </span>
            <button
              disabled={page >= pageCount}
              onClick={() => setPage((p) => p + 1)}
              className="rounded-lg border border-[var(--border)] p-2 disabled:opacity-30"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-3">
        <CustomerStatistics
          customers={rows}
          range={statsRange}
          onRangeChange={setStatsRange}
          className="xl:col-span-1"
        />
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
      </section>
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
        <div className="mb-4 flex items-center gap-2">
          <Sparkles size={18} className="text-[#9b824d]" />
          <h2 className="font-bold">Quick Actions</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <button
            onClick={() => {
              resetFilters();
              document
                .getElementById("customer-directory")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="flex items-center gap-3 rounded-xl border border-[var(--border)] p-4 text-left transition hover:bg-[var(--background)]"
          >
            <span className="grid size-10 place-items-center rounded-xl bg-[#e9ede5] text-[#5f6f5c]">
              <Users size={18} />
            </span>
            <span>
              <b className="block text-sm">Customer List</b>
              <small className="text-xs text-[var(--text-secondary)]">
                Browse all customers
              </small>
            </span>
          </button>
          <button
            onClick={() => setAdding(true)}
            className="flex items-center gap-3 rounded-xl border border-[var(--border)] p-4 text-left transition hover:bg-[var(--background)]"
          >
            <span className="grid size-10 place-items-center rounded-xl bg-[#f6edda] text-[#98702d]">
              <UserPlus size={18} />
            </span>
            <span>
              <b className="block text-sm">Add Customer</b>
              <small className="text-xs text-[var(--text-secondary)]">
                Create a customer profile
              </small>
            </span>
          </button>
          <button
            onClick={() => navigate("/staff/customers/reports")}
            className="flex items-center gap-3 rounded-xl border border-[var(--border)] p-4 text-left transition hover:bg-[var(--background)]"
          >
            <span className="grid size-10 place-items-center rounded-xl bg-[#f0ece5] text-[#8a7556]">
              <BarChart3 size={18} />
            </span>
            <span>
              <b className="block text-sm">Customer Reports</b>
              <small className="text-xs text-[var(--text-secondary)]">
                View customer insights
              </small>
            </span>
          </button>
        </div>
        <p className="mt-4 text-xs text-[var(--text-secondary)]">
          Total spending shown in this preview: ${totalSpent.toLocaleString()}
        </p>
      </section>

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

      {editing ? (
        <EditCustomerModal
          customer={editing}
          onClose={() => setEditing(null)}
          onSave={(form) => {
            if (saveCustomer(form)) setEditing(null);
          }}
        />
      ) : adding ? (
        <CustomerModal
          customer={null}
          onClose={() => setAdding(false)}
          onSave={(form) => {
            if (saveCustomer(form)) setAdding(false);
          }}
        />
      ) : null}
    </div>
  );
}
