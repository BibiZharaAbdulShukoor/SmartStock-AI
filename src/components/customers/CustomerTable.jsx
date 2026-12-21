import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  SlidersHorizontal,
  Download,
  Eye,
  Pencil,
  Trash2,
  Archive,
  X,
  ChevronLeft,
  ChevronRight,
  Crown,
  Check,
  Users,
} from "lucide-react";

import {
  getCustomers,
  subscribeCustomers,
  updateCustomers,
} from "../../data/customerStore";

import { getOrders } from "../../services/storage/orderStorage";
import useNotifications from "../../hooks/useNotifications";

/* =========================
   Customer Order Helpers
========================= */

const normalizeValue = (value) =>
  String(value || "")
    .trim()
    .toLowerCase();

const isOrderForCustomer = (order, customer) => {
  if (!order || !customer) return false;

  const orderCustomerId = order.customerId || order.customer?.id || "";

  const orderEmail =
    order.customerEmail || order.email || order.customer?.email || "";

  const orderPhone =
    order.customerPhone || order.phone || order.customer?.phone || "";

  const orderName =
    order.customerName || order.customer?.name || order.name || "";

  if (
    orderCustomerId &&
    customer.id &&
    String(orderCustomerId) === String(customer.id)
  ) {
    return true;
  }

  if (
    orderEmail &&
    customer.email &&
    normalizeValue(orderEmail) === normalizeValue(customer.email)
  ) {
    return true;
  }

  if (
    orderPhone &&
    customer.phone &&
    normalizeValue(orderPhone) === normalizeValue(customer.phone)
  ) {
    return true;
  }

  if (
    orderName &&
    customer.name &&
    normalizeValue(orderName) === normalizeValue(customer.name)
  ) {
    return true;
  }

  return false;
};

const getCustomerOrderCount = (customer, allOrders = []) => {
  if (!customer) return 0;

  const customerOrders = allOrders.filter((order) =>
    isOrderForCustomer(order, customer),
  );

  const linkedOrderKeys = new Set(
    customerOrders
      .flatMap((order) => [order.id, order.orderNumber])
      .filter(Boolean)
      .map(String),
  );

  const legacyPurchases = (customer.purchases || []).filter((purchase) => {
    const key = String(purchase.orderId || purchase.id || "");

    return !key || !linkedOrderKeys.has(key);
  });

  return customerOrders.length + legacyPurchases.length;
};

/* =========================
   Customer Table
========================= */

function CustomerTable({
  quickFilter,
  onClearQuickFilter,
  showArchived = false,
}) {
  const navigate = useNavigate();
  const { addNotification } = useNotifications();

  const [customerList, setLocalCustomerList] = useState(getCustomers());

  const setCustomerList = (updater) => updateCustomers(updater);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [segmentFilter, setSegmentFilter] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [minSpend, setMinSpend] = useState("");
  const [maxSpend, setMaxSpend] = useState("");
  const [minOrders, setMinOrders] = useState("");
  const [maxOrders, setMaxOrders] = useState("");
  const [joinDateFrom, setJoinDateFrom] = useState("");
  const [joinDateTo, setJoinDateTo] = useState("");
  const [pageSize, setPageSize] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState([]);
  const [activeCustomer, setActiveCustomer] = useState(null);
  const [modalType, setModalType] = useState("");
  const [editForm, setEditForm] = useState(null);

  // Keep customer table synchronized
  useEffect(() => {
    return subscribeCustomers(() => {
      setLocalCustomerList(getCustomers());
    });
  }, []);

  // Reset pagination when quick filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [quickFilter]);

  // Read real orders
  const allOrders = useMemo(() => getOrders() || [], [customerList]);

  // Calculate actual order count for every customer
  const customersWithOrderCount = useMemo(
    () =>
      customerList.map((customer) => ({
        ...customer,
        calculatedOrders: getCustomerOrderCount(customer, allOrders),
      })),
    [customerList, allOrders],
  );

  /* =========================
     Filter and Sort
  ========================= */

  const filteredCustomers = useMemo(() => {
    let result = customersWithOrderCount.filter((customer) =>
      showArchived
        ? customer.status === "Archived"
        : customer.status !== "Archived",
    );

    if (!showArchived && quickFilter === "VIP") {
      result = result.filter((customer) => customer.segment === "VIP");
    } else if (!showArchived && quickFilter === "Inactive") {
      result = result.filter((customer) => customer.status === "Inactive");
    }

    if (search.trim()) {
      const term = search.toLowerCase();

      result = result.filter((customer) =>
        [customer.name, customer.email, customer.phone, customer.id]
          .join(" ")
          .toLowerCase()
          .includes(term),
      );
    }

    if (statusFilter !== "All") {
      result = result.filter((customer) => customer.status === statusFilter);
    }

    if (segmentFilter !== "All") {
      result = result.filter((customer) => customer.segment === segmentFilter);
    }

    if (minSpend !== "") {
      result = result.filter(
        (customer) => Number(customer.totalSpent || 0) >= Number(minSpend),
      );
    }

    if (maxSpend !== "") {
      result = result.filter(
        (customer) => Number(customer.totalSpent || 0) <= Number(maxSpend),
      );
    }

    if (minOrders !== "") {
      result = result.filter(
        (customer) =>
          Number(customer.calculatedOrders || 0) >= Number(minOrders),
      );
    }

    if (maxOrders !== "") {
      result = result.filter(
        (customer) =>
          Number(customer.calculatedOrders || 0) <= Number(maxOrders),
      );
    }

    if (joinDateFrom) {
      result = result.filter(
        (customer) => new Date(customer.joinDate) >= new Date(joinDateFrom),
      );
    }

    if (joinDateTo) {
      result = result.filter(
        (customer) =>
          new Date(customer.joinDate) <= new Date(`${joinDateTo}T23:59:59`),
      );
    }

    if (sortBy === "newest") {
      result.sort((a, b) => new Date(b.joinDate) - new Date(a.joinDate));
    } else if (sortBy === "oldest") {
      result.sort((a, b) => new Date(a.joinDate) - new Date(b.joinDate));
    } else if (sortBy === "name-asc") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "name-desc") {
      result.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortBy === "highest") {
      result.sort(
        (a, b) => Number(b.totalSpent || 0) - Number(a.totalSpent || 0),
      );
    } else if (sortBy === "lowest") {
      result.sort(
        (a, b) => Number(a.totalSpent || 0) - Number(b.totalSpent || 0),
      );
    } else if (sortBy === "orders") {
      result.sort(
        (a, b) =>
          Number(b.calculatedOrders || 0) - Number(a.calculatedOrders || 0),
      );
    } else if (sortBy === "orders-lowest") {
      result.sort(
        (a, b) =>
          Number(a.calculatedOrders || 0) - Number(b.calculatedOrders || 0),
      );
    }

    return result;
  }, [
    customersWithOrderCount,
    showArchived,
    quickFilter,
    search,
    statusFilter,
    segmentFilter,
    minSpend,
    maxSpend,
    minOrders,
    maxOrders,
    joinDateFrom,
    joinDateTo,
    sortBy,
  ]);

  /* =========================
     Pagination
  ========================= */

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCustomers.length / pageSize),
  );

  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * pageSize;

  const visibleCustomers = filteredCustomers.slice(
    startIndex,
    startIndex + pageSize,
  );

  const allVisibleSelected =
    visibleCustomers.length > 0 &&
    visibleCustomers.every((customer) => selectedIds.includes(customer.id));

  /* =========================
     Helpers
  ========================= */

  const formatMoney = (amount) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(Number(amount || 0));

  const formatDate = (date) => {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "—";

    return parsedDate.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setSegmentFilter("All");
    setMinSpend("");
    setMaxSpend("");
    setMinOrders("");
    setMaxOrders("");
    setJoinDateFrom("");
    setJoinDateTo("");
    setSortBy("newest");
    setCurrentPage(1);
  };

  const toggleCustomer = (id) => {
    setSelectedIds((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    );
  };

  const toggleVisible = () => {
    if (allVisibleSelected) {
      setSelectedIds((previous) =>
        previous.filter(
          (id) => !visibleCustomers.some((customer) => customer.id === id),
        ),
      );
    } else {
      setSelectedIds((previous) => [
        ...new Set([
          ...previous,
          ...visibleCustomers.map((customer) => customer.id),
        ]),
      ]);
    }
  };

  /* =========================
     CSV Export
  ========================= */

  const exportCSV = (list) => {
    const headers = [
      "Customer ID",
      "Name",
      "Email",
      "Phone",
      "Status",
      "Segment",
      "Total Orders",
      "Total Spent",
      "Join Date",
    ];

    const escapeCSV = (value) =>
      '"' + String(value ?? "").replace(/"/g, '""') + '"';

    const rows = list.map((customer) => [
      customer.id,
      customer.name,
      customer.email,
      customer.phone,
      customer.status,
      customer.segment,
      getCustomerOrderCount(customer, getOrders() || []),
      customer.totalSpent,
      customer.joinDate,
    ]);

    const csv = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(",")),
    ].join("\r\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "SmartStock-Customers.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  /* =========================
     Bulk Actions
  ========================= */

  const handleBulkAction = (action) => {
    const selectedCustomers = customerList.filter((customer) =>
      selectedIds.includes(customer.id),
    );

    if (action === "export") {
      exportCSV(selectedCustomers);
      return;
    }

    if (selectedCustomers.length === 0) return;

    const statusValues = {
      archive: "Archived",
      activate: "Active",
      block: "Blocked",
    };

    const actionLabels = {
      archive: "archived",
      activate: "activated",
      block: "blocked",
    };

    setCustomerList((previous) =>
      previous.map((customer) => {
        if (!selectedIds.includes(customer.id)) return customer;

        if (statusValues[action]) {
          return {
            ...customer,
            ...(action === "archive"
              ? {
                  archivedFromStatus: customer.status,
                  archivedAt: new Date().toISOString(),
                }
              : {}),
            status: statusValues[action],
          };
        }

        return customer;
      }),
    );

    if (actionLabels[action]) {
      const names = selectedCustomers
        .map((customer) => customer.name)
        .join(", ");

      addNotification({
        sourceId: `customers-bulk-${action}-${Date.now()}`,
        type: "customer",
        priority:
          action === "block" || action === "archive" ? "warning" : "info",
        title: `Customers ${actionLabels[action]}`,
        description: `${selectedCustomers.length} customer(s): ${names}.`,
        createdAt: new Date().toISOString(),
        target: "/admin/customers",
        icon: "users",
      });
    }

    setSelectedIds([]);
  };

  /* =========================
     Customer Modals
  ========================= */

  const openModal = (customer, type) => {
    setActiveCustomer(customer);
    setModalType(type);

    setEditForm(
      type === "edit"
        ? {
            name: customer.name || "",
            email: customer.email || "",
            phone: customer.phone || "",
            address: customer.address || "",
            city: customer.city || "",
            status: customer.status || "Active",
            segment: customer.segment || "Regular",
            notes: customer.notes || "",
          }
        : null,
    );
  };

  const closeModal = () => {
    setActiveCustomer(null);
    setModalType("");
    setEditForm(null);
  };

  /* =========================
     Save Customer
  ========================= */

  const saveCustomer = (event) => {
    event.preventDefault();

    if (!activeCustomer || !editForm) return;

    const updatedCustomer = {
      ...activeCustomer,
      ...editForm,
      name: editForm.name.trim(),
      email: editForm.email.trim(),
      phone: editForm.phone.trim(),
    };

    setCustomerList((previous) =>
      previous.map((customer) =>
        customer.id === activeCustomer.id ? updatedCustomer : customer,
      ),
    );

    addNotification({
      sourceId: `customer-updated-${activeCustomer.id}-${Date.now()}`,
      type: "customer",
      priority: "info",
      title: "Customer Updated",
      description: `${updatedCustomer.name}'s customer profile has been updated.`,
      createdAt: new Date().toISOString(),
      target: "/admin/customers",
      icon: "user-round",
    });

    closeModal();
  };

  /* =========================
     Archive Customer
  ========================= */

  const deleteCustomer = () => {
    if (!activeCustomer) return;

    const customer = activeCustomer;
    const now = new Date().toISOString();

    setCustomerList((previous) =>
      previous.map((item) =>
        item.id === customer.id
          ? {
              ...item,
              archivedFromStatus:
                item.status === "Archived"
                  ? item.archivedFromStatus || "Active"
                  : item.status,
              archivedAt: item.archivedAt || now,
              status: "Archived",
            }
          : item,
      ),
    );

    addNotification({
      sourceId: `customer-archived-${customer.id}-${Date.now()}`,
      type: "customer",
      priority: "warning",
      title: "Customer Archived",
      description: `${customer.name} has been moved to Archived Customers.`,
      createdAt: now,
      target: "/admin/customers/archived",
      icon: "user-round",
    });

    setSelectedIds((previous) => previous.filter((id) => id !== customer.id));

    closeModal();
  };

  /* =========================
     Restore Customer
  ========================= */

  const restoreCustomer = () => {
    if (!activeCustomer) return;

    const customer = activeCustomer;

    setCustomerList((previous) =>
      previous.map((item) =>
        item.id === customer.id
          ? {
              ...item,
              status: item.archivedFromStatus || "Active",
              archivedFromStatus: undefined,
              archivedAt: undefined,
            }
          : item,
      ),
    );

    addNotification({
      sourceId: `customer-restored-${customer.id}-${Date.now()}`,
      type: "customer",
      priority: "info",
      title: "Customer Restored",
      description: `${customer.name} has been restored to the customer list.`,
      createdAt: new Date().toISOString(),
      target: "/admin/customers",
      icon: "user-round",
    });

    closeModal();
  };

  /* =========================
     Permanently Delete
  ========================= */

  const permanentlyDeleteCustomer = () => {
    if (!activeCustomer) return;

    const customer = activeCustomer;

    setCustomerList((previous) =>
      previous.filter((item) => item.id !== customer.id),
    );

    addNotification({
      sourceId: `customer-permanently-deleted-${customer.id}-${Date.now()}`,
      type: "customer",
      priority: "warning",
      title: "Customer Permanently Deleted",
      description: `${customer.name}'s customer profile has been permanently removed. Existing orders remain unchanged.`,
      createdAt: new Date().toISOString(),
      target: "/admin/customers",
      icon: "user-round",
    });

    setSelectedIds((previous) => previous.filter((id) => id !== customer.id));

    closeModal();
  };

  /* =========================
     Status Styles
  ========================= */

  const statusStyle = (status) => {
    if (status === "Active") {
      return "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/25 dark:text-emerald-300";
    }

    if (status === "Inactive") {
      return "bg-amber-50 text-amber-700 dark:bg-amber-900/25 dark:text-amber-300";
    }

    if (status === "Blocked") {
      return "bg-rose-50 text-rose-700 dark:bg-rose-900/25 dark:text-rose-300";
    }

    if (status === "Archived") {
      return "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300";
    }

    return "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-200";
  };

  /* =========================
     Render
  ========================= */

  return (
    <section className="mt-6 min-w-0">
      {/* Table heading */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[var(--heading)]">
            All Customers
          </h2>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            View and manage your customer information.
          </p>

          {quickFilter && (
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[var(--light-beige)] px-3 py-1 text-xs font-semibold text-[var(--primary)]">
                Showing {quickFilter} Customers
              </span>

              <button
                type="button"
                onClick={onClearQuickFilter}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-secondary)] shadow-sm transition-all duration-200 hover:border-[var(--primary)] hover:bg-[var(--light-beige)] hover:text-[var(--primary)]"
              >
                <X size={13} />
                Clear filter
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Search and filters */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm">
        <div className="flex flex-col gap-3 xl:flex-row">
          <div className="relative min-w-0 flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
            />

            <input
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search name, email, phone or customer ID..."
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] py-3 pl-10 pr-4 text-sm text-[var(--heading)] outline-none transition focus:border-[var(--primary)]"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => {
              setStatusFilter(event.target.value);
              setCurrentPage(1);
            }}
            className="rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-3 text-sm text-[var(--heading)] outline-none focus:border-[var(--primary)]"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="Blocked">Blocked</option>
            <option value="Archived">Archived</option>
          </select>

          <select
            value={sortBy}
            onChange={(event) => {
              setSortBy(event.target.value);
              setCurrentPage(1);
            }}
            className="rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-3 text-sm text-[var(--heading)] outline-none focus:border-[var(--primary)]"
          >
            <option value="newest">Newest Joined</option>
            <option value="oldest">Oldest Joined</option>
            <option value="name-asc">Name A–Z</option>
            <option value="name-desc">Name Z–A</option>
            <option value="highest">Highest Spending</option>
            <option value="lowest">Lowest Spending</option>
            <option value="orders">Most Orders</option>
            <option value="orders-lowest">Least Orders</option>
          </select>

          <button
            type="button"
            onClick={() => setShowAdvanced((value) => !value)}
            className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
              showAdvanced
                ? "border-[var(--primary)] bg-[var(--light-beige)] text-[var(--primary)]"
                : "border-[var(--border)] text-[var(--heading)] hover:border-[var(--primary)]"
            }`}
          >
            <SlidersHorizontal size={16} />
            Advanced Filters
          </button>
        </div>

        {showAdvanced && (
          <div className="mt-4 grid grid-cols-1 gap-3 border-t border-[var(--border)] pt-4 sm:grid-cols-2 xl:grid-cols-4">
            <select
              value={segmentFilter}
              onChange={(event) => {
                setSegmentFilter(event.target.value);
                setCurrentPage(1);
              }}
              className="rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--heading)] outline-none"
            >
              <option value="All">All Segments</option>
              <option value="VIP">VIP</option>
              <option value="Regular">Regular</option>
              <option value="New">New</option>
            </select>

            <input
              type="number"
              min="0"
              value={minSpend}
              onChange={(event) => {
                setMinSpend(event.target.value);
                setCurrentPage(1);
              }}
              placeholder="Minimum spend ($)"
              className="rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--heading)] outline-none"
            />

            <input
              type="number"
              min="0"
              value={maxSpend}
              onChange={(event) => {
                setMaxSpend(event.target.value);
                setCurrentPage(1);
              }}
              placeholder="Maximum spend ($)"
              className="rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--heading)] outline-none"
            />

            <input
              type="number"
              min="0"
              value={minOrders}
              onChange={(event) => {
                setMinOrders(event.target.value);
                setCurrentPage(1);
              }}
              placeholder="Minimum orders"
              className="rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--heading)] outline-none"
            />

            <input
              type="date"
              value={joinDateFrom}
              onChange={(event) => {
                setJoinDateFrom(event.target.value);
                setCurrentPage(1);
              }}
              aria-label="Join date from"
              className="rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--heading)] outline-none"
            />

            <input
              type="date"
              value={joinDateTo}
              onChange={(event) => {
                setJoinDateTo(event.target.value);
                setCurrentPage(1);
              }}
              aria-label="Join date to"
              className="rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--heading)] outline-none"
            />

            <input
              type="number"
              min="0"
              value={maxOrders}
              onChange={(event) => {
                setMaxOrders(event.target.value);
                setCurrentPage(1);
              }}
              placeholder="Maximum orders"
              className="rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--heading)] outline-none"
            />

            <div className="flex items-center gap-2 sm:col-span-2 xl:col-span-4">
              <button
                type="button"
                onClick={resetFilters}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-[var(--text-secondary)] transition hover:bg-[var(--background)]"
              >
                Reset Filters
              </button>

              <span className="text-xs text-[var(--text-secondary)]">
                {filteredCustomers.length} matching customers
              </span>
            </div>
          </div>
        )}

        {/* Bulk actions */}
        {selectedIds.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl bg-[var(--light-beige)] p-3">
            <span className="mr-2 text-sm font-semibold text-[var(--heading)]">
              {selectedIds.length} selected
            </span>

            <button
              type="button"
              onClick={() => handleBulkAction("activate")}
              className="rounded-lg bg-[var(--surface)] px-3 py-2 text-xs font-semibold text-[var(--primary)]"
            >
              Activate
            </button>

            <button
              type="button"
              onClick={() => handleBulkAction("block")}
              className="rounded-lg bg-[var(--surface)] px-3 py-2 text-xs font-semibold text-rose-600"
            >
              Block
            </button>

            <button
              type="button"
              onClick={() => handleBulkAction("archive")}
              className="rounded-lg bg-[var(--surface)] px-3 py-2 text-xs font-semibold text-[var(--heading)]"
            >
              <Archive size={13} className="mr-1 inline" />
              Archive
            </button>

            <button
              type="button"
              onClick={() => handleBulkAction("export")}
              className="rounded-lg bg-[var(--surface)] px-3 py-2 text-xs font-semibold text-[var(--heading)]"
            >
              <Download size={13} className="mr-1 inline" />
              Export
            </button>
          </div>
        )}

        {/* Customer table */}
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[950px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--border)] text-xs uppercase tracking-wide text-[var(--text-secondary)]">
                <th className="px-3 py-4">
                  <input
                    type="checkbox"
                    checked={allVisibleSelected}
                    onChange={toggleVisible}
                    aria-label="Select all visible customers"
                    className="h-4 w-4 accent-[var(--primary)]"
                  />
                </th>

                <th className="px-3 py-4 font-semibold">Customer</th>
                <th className="px-3 py-4 font-semibold">Segment</th>
                <th className="px-3 py-4 font-semibold">Phone</th>
                <th className="px-3 py-4 font-semibold">Orders</th>
                <th className="px-3 py-4 font-semibold">Total Spent</th>
                <th className="px-3 py-4 font-semibold">Status</th>
                <th className="px-3 py-4 font-semibold">Join Date</th>
                <th className="px-3 py-4 text-right font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[var(--border)]">
              {visibleCustomers.map((customer) => (
                <tr
                  key={customer.id}
                  className="transition-colors hover:bg-[var(--background)]"
                >
                  <td className="px-3 py-4">
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(customer.id)}
                      onChange={() => toggleCustomer(customer.id)}
                      aria-label={`Select ${customer.name}`}
                      className="h-4 w-4 accent-[var(--primary)]"
                    />
                  </td>

                  <td className="px-3 py-4">
                    <div className="flex items-center gap-3">
                      {customer.avatar ? (
                        <img
                          src={customer.avatar}
                          alt={customer.name}
                          className="h-10 w-10 rounded-full border border-[var(--border)] object-cover"
                        />
                      ) : (
                        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--light-beige)] text-sm font-semibold text-[var(--primary)]">
                          {customer.name?.charAt(0)?.toUpperCase() || "C"}
                        </div>
                      )}

                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p className="max-w-[180px] truncate text-sm font-semibold text-[var(--heading)]">
                            {customer.name}
                          </p>

                          {customer.segment === "VIP" && (
                            <Crown
                              size={14}
                              className="shrink-0 text-[var(--primary)]"
                            />
                          )}
                        </div>

                        <p className="max-w-[190px] truncate text-xs text-[var(--text-secondary)]">
                          {customer.email}
                        </p>

                        <p className="mt-0.5 text-[10px] text-[var(--text-secondary)]">
                          {customer.id}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-3 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                        customer.segment === "VIP"
                          ? "bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-300"
                          : customer.segment === "New"
                            ? "bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-300"
                            : "bg-[var(--light-beige)] text-[var(--primary)]"
                      }`}
                    >
                      {customer.segment === "VIP" && <Crown size={12} />}
                      {customer.segment || "Regular"}
                    </span>
                  </td>

                  <td className="px-3 py-4 text-sm text-[var(--text-secondary)]">
                    {customer.phone}
                  </td>

                  <td className="px-3 py-4 text-sm font-medium text-[var(--heading)]">
                    {customer.calculatedOrders}
                  </td>

                  <td className="px-3 py-4 text-sm font-semibold text-[var(--heading)]">
                    {formatMoney(customer.totalSpent)}
                  </td>

                  <td className="px-3 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyle(customer.status)}`}
                    >
                      {customer.status}
                    </span>
                  </td>

                  <td className="px-3 py-4 text-sm text-[var(--text-secondary)]">
                    {formatDate(customer.joinDate)}
                  </td>

                  <td className="px-3 py-4">
                    <div className="flex justify-end gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          navigate(`/admin/customers/${customer.id}`)
                        }
                        title="View customer"
                        className="rounded-lg p-2 text-[var(--text-secondary)] transition hover:bg-[var(--light-beige)] hover:text-[var(--primary)]"
                      >
                        <Eye size={16} />
                      </button>

                      {!showArchived && (
                        <button
                          type="button"
                          onClick={() =>
                            navigate(`/admin/customers/${customer.id}/edit`)
                          }
                          title="Edit customer"
                          className="rounded-lg p-2 text-[var(--text-secondary)] transition hover:bg-[var(--light-beige)] hover:text-[var(--primary)]"
                        >
                          <Pencil size={16} />
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => openModal(customer, "delete")}
                        title="Delete or archive customer"
                        className="rounded-lg p-2 text-[var(--text-secondary)] transition hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {visibleCustomers.length === 0 && (
                <tr>
                  <td colSpan="9" className="px-4 py-12 text-center">
                    <Users
                      size={30}
                      className="mx-auto text-[var(--text-secondary)]"
                    />

                    <p className="mt-3 text-sm font-semibold text-[var(--heading)]">
                      No customers found
                    </p>

                    <p className="mt-1 text-xs text-[var(--text-secondary)]">
                      Try changing your search or filters.
                    </p>

                    <button
                      type="button"
                      onClick={resetFilters}
                      className="mt-3 text-sm font-semibold text-[var(--primary)]"
                    >
                      Clear all filters
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
          <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
            <span>Rows per page</span>

            <select
              value={pageSize}
              onChange={(event) => {
                setPageSize(Number(event.target.value));
                setCurrentPage(1);
              }}
              className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-2 py-1.5 text-sm text-[var(--heading)]"
            >
              {[5, 10, 20, 50].map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>

            <span>
              {filteredCustomers.length === 0
                ? "0 results"
                : `${startIndex + 1}-${Math.min(
                    startIndex + pageSize,
                    filteredCustomers.length,
                  )} of ${filteredCustomers.length}`}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
              className="rounded-lg border border-[var(--border)] p-2 text-[var(--heading)] transition hover:bg-[var(--background)] disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Previous page"
            >
              <ChevronLeft size={16} />
            </button>

            <span className="min-w-20 text-center text-xs text-[var(--text-secondary)]">
              Page {safePage} of {totalPages}
            </span>

            <button
              type="button"
              disabled={
                safePage === totalPages || filteredCustomers.length === 0
              }
              onClick={() =>
                setCurrentPage((page) => Math.min(totalPages, page + 1))
              }
              className="rounded-lg border border-[var(--border)] p-2 text-[var(--heading)] transition hover:bg-[var(--background)] disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Next page"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Customer modals */}
      {activeCustomer && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[var(--border)] p-5">
              <div>
                <h3 className="font-bold text-[var(--heading)]">
                  {modalType === "view"
                    ? "Customer Details"
                    : modalType === "edit"
                      ? "Edit Customer"
                      : "Delete Customer"}
                </h3>

                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  {activeCustomer.id}
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                className="rounded-lg p-2 text-[var(--text-secondary)] hover:bg-[var(--background)]"
                aria-label="Close dialog"
              >
                <X size={19} />
              </button>
            </div>

            {modalType === "view" && (
              <div className="p-5">
                <div className="flex items-center gap-4">
                  {activeCustomer.avatar ? (
                    <img
                      src={activeCustomer.avatar}
                      alt={activeCustomer.name}
                      className="h-16 w-16 rounded-full border border-[var(--border)] object-cover"
                    />
                  ) : (
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--light-beige)] text-xl font-bold text-[var(--primary)]">
                      {activeCustomer.name?.charAt(0)?.toUpperCase() || "C"}
                    </div>
                  )}

                  <div>
                    <h4 className="text-lg font-bold text-[var(--heading)]">
                      {activeCustomer.name}
                    </h4>

                    <p className="text-sm text-[var(--text-secondary)]">
                      {activeCustomer.email}
                    </p>

                    <span
                      className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyle(activeCustomer.status)}`}
                    >
                      {activeCustomer.status}
                    </span>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  {[
                    ["Phone", activeCustomer.phone],
                    ["Segment", activeCustomer.segment],
                    [
                      "Total Orders",
                      getCustomerOrderCount(activeCustomer, allOrders),
                    ],
                    ["Total Spent", formatMoney(activeCustomer.totalSpent)],
                    ["Join Date", formatDate(activeCustomer.joinDate)],
                    ["City", activeCustomer.city || "—"],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-xl bg-[var(--background)] p-3"
                    >
                      <p className="text-xs text-[var(--text-secondary)]">
                        {label}
                      </p>

                      <p className="mt-1 text-sm font-semibold text-[var(--heading)]">
                        {value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 rounded-xl border border-[var(--border)] p-4">
                  <h5 className="text-sm font-semibold text-[var(--heading)]">
                    Customer Notes
                  </h5>

                  <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
                    {activeCustomer.notes || "No notes available."}
                  </p>
                </div>

                {/* Purchase History */}
                <div className="mt-5">
                  <h5 className="mb-3 text-sm font-bold text-[var(--heading)]">
                    Purchase History
                  </h5>

                  <div className="space-y-3">
                    {activeCustomer.purchases?.length > 0 ? (
                      activeCustomer.purchases.map((purchase) => (
                        <div
                          key={purchase.id}
                          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3"
                        >
                          <div>
                            <p className="text-sm font-semibold text-[var(--heading)]">
                              {purchase.item}
                            </p>

                            <p className="mt-1 text-xs text-[var(--text-secondary)]">
                              {purchase.id} · {formatDate(purchase.date)}
                            </p>
                          </div>

                          <div className="text-right">
                            <p className="text-sm font-bold text-[var(--heading)]">
                              {formatMoney(purchase.amount)}
                            </p>

                            <span className="mt-1 inline-block rounded-full bg-[var(--light-beige)] px-2.5 py-1 text-xs font-medium text-[var(--primary)]">
                              {purchase.status}
                            </span>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="rounded-xl bg-[var(--background)] p-3 text-sm text-[var(--text-secondary)]">
                        No purchase history available.
                      </p>
                    )}
                  </div>
                </div>

                {/* Activity Timeline */}
                <div className="mt-5">
                  <h5 className="mb-3 text-sm font-bold text-[var(--heading)]">
                    Activity Timeline
                  </h5>

                  <div className="space-y-4">
                    {activeCustomer.activities?.length > 0 ? (
                      activeCustomer.activities.map((activity, index) => (
                        <div
                          key={`${activity.title}-${index}`}
                          className="flex gap-3"
                        >
                          <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--light-beige)] text-[var(--primary)]">
                            <span className="h-2 w-2 rounded-full bg-[var(--primary)]" />
                          </div>

                          <div className="min-w-0 flex-1 border-b border-[var(--border)] pb-3">
                            <p className="text-sm font-semibold text-[var(--heading)]">
                              {activity.title}
                            </p>

                            <p className="mt-1 text-xs text-[var(--text-secondary)]">
                              {activity.description}
                            </p>

                            <p className="mt-1 text-xs text-[var(--text-secondary)]">
                              {formatDate(activity.date)}
                            </p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="rounded-xl bg-[var(--background)] p-3 text-sm text-[var(--text-secondary)]">
                        No activity recorded yet.
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="rounded-xl bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-white"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}

            {/* Edit Customer */}
            {modalType === "edit" && editForm && (
              <form onSubmit={saveCustomer} className="space-y-4 p-5">
                {[
                  ["name", "Full Name"],
                  ["email", "Email Address"],
                  ["phone", "Phone Number"],
                ].map(([field, label]) => (
                  <div key={field}>
                    <label className="mb-1.5 block text-sm font-medium text-[var(--heading)]">
                      {label}
                    </label>

                    <input
                      required
                      type={field === "email" ? "email" : "text"}
                      value={editForm[field]}
                      onChange={(event) =>
                        setEditForm((previous) => ({
                          ...previous,
                          [field]: event.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--heading)] outline-none focus:border-[var(--primary)]"
                    />
                  </div>
                ))}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-[var(--heading)]">
                      Status
                    </label>

                    <select
                      value={editForm.status}
                      onChange={(event) =>
                        setEditForm((previous) => ({
                          ...previous,
                          status: event.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--heading)]"
                    >
                      <option>Active</option>
                      <option>Inactive</option>
                      <option>Blocked</option>
                      <option>Archived</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-[var(--heading)]">
                      Segment
                    </label>

                    <select
                      value={editForm.segment}
                      onChange={(event) =>
                        setEditForm((previous) => ({
                          ...previous,
                          segment: event.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--heading)]"
                    >
                      <option>VIP</option>
                      <option>Regular</option>
                      <option>New</option>
                      <option>Inactive</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-[var(--heading)]">
                    Notes
                  </label>

                  <textarea
                    rows={3}
                    value={editForm.notes}
                    onChange={(event) =>
                      setEditForm((previous) => ({
                        ...previous,
                        notes: event.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--heading)] outline-none focus:border-[var(--primary)]"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm text-[var(--heading)]"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-white"
                  >
                    <Check size={16} />
                    Save Changes
                  </button>
                </div>
              </form>
            )}

            {/* Delete / Archive */}
            {modalType === "delete" && (
              <div className="p-5">
                <div className="rounded-xl bg-rose-50 p-4 text-sm leading-6 text-rose-700 dark:bg-rose-900/20 dark:text-rose-300">
                  {showArchived
                    ? "Restore this customer to the customer list or permanently delete the customer profile. Existing orders will remain unchanged."
                    : "Archive this customer or permanently delete the customer profile. Permanent deletion cannot be undone. Existing orders will remain unchanged."}
                </div>

                <div className="mt-5 flex flex-wrap justify-end gap-2">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm text-[var(--heading)]"
                  >
                    Cancel
                  </button>

                  {showArchived ? (
                    <button
                      type="button"
                      onClick={restoreCustomer}
                      className="rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
                    >
                      Restore Customer
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={deleteCustomer}
                      className="rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
                    >
                      Archive Customer
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={permanentlyDeleteCustomer}
                    className="rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-700"
                  >
                    Permanently Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default CustomerTable;
