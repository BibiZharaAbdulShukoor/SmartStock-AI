
/*
  SmartStock AI - Orders Management Page

  Features:
  - Dynamic order statistics
  - Orders overview chart
  - Orders by status chart
  - Search, filters and sorting
  - Bulk order actions
  - CSV export
  - Order details modal
  - Safe order cancellation
  - Pagination
  - LocalStorage through useOrders
*/

import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Search,
  Download,
  Plus,
  ShoppingBag,
  DollarSign,
  Clock,
  CheckCircle,
  Eye,
  Pencil,
  XCircle,
  ChevronLeft,
  ChevronRight,
  Package,
  RefreshCw,
  X,
  Filter,
  ArrowUpDown,
  Truck,
  RotateCcw,
  FileSpreadsheet,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import useOrders from "../../hooks/useOrders";
import useDresses from "../../hooks/useDresses";
import OrderHeader from "../../components/orders/OrderHeader";
import OrderQuickActions from "../../components/orders/OrderQuickActions";
import OrderSummary from "../../components/orders/OrderSummary";
import OrderOverview from "../../components/orders/OrderOverview";
import OrderStatusChart from "../../components/orders/OrderStatusChart";
import OrderFilters from "../../components/orders/OrderFilters";
import OrderSort from "../../components/orders/OrderSort";
import BulkOrderActions from "../../components/orders/BulkOrderActions";
import OrderPagination from "../../components/orders/OrderPagination";
import CancelOrderModal from "../../components/orders/CancelOrderModal";
import OrderTable from "../../components/orders/OrderTable";
import OrderTableRow from "../../components/orders/OrderTableRow";

// --------------------------------------------------
// Constants
// --------------------------------------------------

const PAGE_SIZES = [5, 10, 20, 50];

const STATUS_COLORS = {
  Completed: "#5f8b68",
  Delivered: "#5f8b68",
  Pending: "#d6a64b",
  Confirmed: "#829b83",
  Processing: "#718b9c",
  Shipped: "#7897aa",
  Cancelled: "#c47777",
  Returned: "#9a83ad",
};

const ORDER_STATUSES = [
  "Pending",
  "Confirmed",
  "Processing",
  "Shipped",
  "Delivered",
  "Completed",
  "Cancelled",
  "Returned",
];

const PAYMENT_STATUSES = [
  "Pending",
  "Paid",
  "Partial",
  "Failed",
  "Refunded",
];

// --------------------------------------------------
// Helper Functions
// --------------------------------------------------

const currency = (amount = 0) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(Number(amount) || 0);

const formatDate = (date) => {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  return parsedDate.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const getStatusClass = (status = "") => {
  const styles = {
    Completed: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
    Delivered: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
    Pending: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300",
    Confirmed: "bg-lime-100 text-lime-800 dark:bg-lime-900/30 dark:text-lime-300",
    Processing: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
    Shipped: "bg-sky-100 text-sky-800 dark:bg-sky-900/30 dark:text-sky-300",
    Cancelled: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
    Returned: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300",
  };

  return styles[status] || "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-200";
};

const getPaymentClass = (status = "") => {
  const styles = {
    Paid: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
    Pending: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300",
    Partial: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
    Failed: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
    Refunded: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300",
  };

  return styles[status] || "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-200";
};

// --------------------------------------------------
// Reusable Summary Card
// --------------------------------------------------

function SummaryCard({ title, value, description, icon: Icon, trend }) {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-[var(--text-secondary)]">{title}</p>

          <h3 className="mt-2 text-2xl font-bold text-[var(--heading)]">
            {value}
          </h3>

          <p className="mt-2 text-xs text-[var(--text-secondary)]">
            {description}
          </p>
        </div>

        <div className="rounded-xl bg-[var(--light-beige)] p-3 text-[var(--primary)]">
          <Icon size={22} />
        </div>
      </div>

      {trend && (
        <p className="mt-3 text-xs font-medium text-[var(--primary)]">
          {trend}
        </p>
      )}
    </div>
  );
}

// --------------------------------------------------
// Reusable Status Badge
// --------------------------------------------------

function StatusBadge({ status, payment = false }) {
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
        payment ? getPaymentClass(status) : getStatusClass(status)
      }`}
    >
      {status || "Unknown"}
    </span>
  );
}

// --------------------------------------------------
// Main Orders Page
// --------------------------------------------------

export default function OrdersPage() {
  const navigate = useNavigate();

  const {
    orders = [],
    statistics = {},
    cancelOrder,
    changeOrderStatus,
  } = useOrders();
  const { dresses = [] } = useDresses();

  // Search and filter states
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [paymentFilter, setPaymentFilter] = useState("All");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [customerFilter, setCustomerFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [minAmount, setMinAmount] = useState("");
  const [maxAmount, setMaxAmount] = useState("");
  const [methodFilter, setMethodFilter] = useState("All");
  const [sortBy, setSortBy] = useState("newest");

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Selection and modal states
  const [selectedOrders, setSelectedOrders] = useState([]);
  const [cancelTarget, setCancelTarget] = useState(null);

  // Chart period
  const [chartPeriod, setChartPeriod] = useState("30");

  // ------------------------------------------------
  // Filter and search orders
  // ------------------------------------------------

  const filteredOrders = useMemo(() => {
    let result = [...orders];

    const query = search.trim().toLowerCase();

    if (query) {
      result = result.filter((order) => {
        const items = (order.items || [])
          .map((item) => item.dressName || "")
          .join(" ");

        return (
          String(order.orderNumber || order.id || "").toLowerCase().includes(query) ||
          String(order.customerName || "").toLowerCase().includes(query) ||
          String(order.customerEmail || "").toLowerCase().includes(query) ||
          String(order.customerPhone || "").toLowerCase().includes(query) ||
          items.toLowerCase().includes(query)
        );
      });
    }

    if (statusFilter !== "All") {
      result = result.filter(
        (order) => order.orderStatus === statusFilter
      );
    }

    if (paymentFilter !== "All") {
      result = result.filter(
        (order) => order.paymentStatus === paymentFilter
      );
    }

    if (dateFrom) {
      result = result.filter(order => new Date(order.orderDate || order.createdAt) >= new Date(dateFrom + "T00:00:00"));
    }
    if (dateTo) {
      result = result.filter(order => new Date(order.orderDate || order.createdAt) <= new Date(dateTo + "T23:59:59"));
    }
    if (customerFilter !== "All") result = result.filter(order => order.customerName === customerFilter);
    if (categoryFilter !== "All") result = result.filter(order => (order.items || []).some(item => item.category === categoryFilter || item.dressCategory === categoryFilter));
    if (minAmount !== "") result = result.filter(order => Number(order.total || 0) >= Number(minAmount));
    if (maxAmount !== "") result = result.filter(order => Number(order.total || 0) <= Number(maxAmount));
    if (methodFilter !== "All") result = result.filter(order => order.paymentMethod === methodFilter);
    if (dateFrom) result = result.filter(order => new Date(order.orderDate || order.createdAt) >= new Date(dateFrom + "T00:00:00"));
    if (dateTo) result = result.filter(order => new Date(order.orderDate || order.createdAt) <= new Date(dateTo + "T23:59:59"));
    if (customerFilter !== "All") result = result.filter(order => order.customerName === customerFilter);
    if (categoryFilter !== "All") result = result.filter(order => (order.items || []).some(item => item.category === categoryFilter || item.dressCategory === categoryFilter || dresses.find(d => String(d.id) === String(item.dressId))?.category === categoryFilter));
    if (minAmount !== "") result = result.filter(order => Number(order.total || 0) >= Number(minAmount));
    if (maxAmount !== "") result = result.filter(order => Number(order.total || 0) <= Number(maxAmount));
    if (methodFilter !== "All") result = result.filter(order => order.paymentMethod === methodFilter);
    // Sorting
    result.sort((a, b) => {
      switch (sortBy) {
        case "oldest":
          return new Date(a.orderDate || a.createdAt) -
            new Date(b.orderDate || b.createdAt);

        case "highest":
          return Number(b.total || 0) - Number(a.total || 0);

        case "lowest":
          return Number(a.total || 0) - Number(b.total || 0);

        case "customer-az":
          return (a.customerName || "").localeCompare(b.customerName || "");

        case "customer-za":
          return (b.customerName || "").localeCompare(a.customerName || "");

        case "newest":
        default:
          return new Date(b.orderDate || b.createdAt) -
            new Date(a.orderDate || a.createdAt);
      }
    });

    return result;
  }, [orders, search, statusFilter, paymentFilter, dateFrom, dateTo, customerFilter, categoryFilter, minAmount, maxAmount, methodFilter, sortBy]);

  // ------------------------------------------------
  // Pagination
  // ------------------------------------------------

  const totalPages = Math.max(
    1,
    Math.ceil(filteredOrders.length / pageSize)
  );

  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedOrders = filteredOrders.slice(
    (safeCurrentPage - 1) * pageSize,
    safeCurrentPage * pageSize
  );

  // ------------------------------------------------
  // Chart data
  // ------------------------------------------------

  const overviewData = useMemo(() => {
    const days = Number(chartPeriod);
    const now = new Date();

    const buckets = [];

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(now.getDate() - i);

      buckets.push({
        date: date.toISOString().slice(0, 10),
        label:
          days === 7
            ? date.toLocaleDateString("en-US", { weekday: "short" })
            : date.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              }),
        orders: 0,
        revenue: 0,
      });
    }

    orders.forEach((order) => {
      const orderDate = new Date(order.orderDate || order.createdAt);

      if (Number.isNaN(orderDate.getTime())) return;

      const dateKey = orderDate.toISOString().slice(0, 10);
      const bucket = buckets.find((item) => item.date === dateKey);

      if (bucket) {
        bucket.orders += 1;

        if (order.paymentStatus === "Paid") {
          bucket.revenue += Number(order.total || 0);
        }
      }
    });

    return buckets;
  }, [orders, chartPeriod]);

  const statusChartData = useMemo(() => {
    const counts = {};

    orders.forEach((order) => {
      const status = order.orderStatus || "Pending";
      counts[status] = (counts[status] || 0) + 1;
    });

    return Object.entries(counts).map(([name, value]) => ({
      name,
      value,
      color: STATUS_COLORS[name] || "#9ca3af",
    }));
  }, [orders]);

  // ------------------------------------------------
  // Selection handlers
  // ------------------------------------------------

  const toggleOrderSelection = (id) => {
    setSelectedOrders((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const toggleSelectAll = () => {
    const pageIds = paginatedOrders.map((order) => order.id);

    const allSelected = pageIds.every((id) =>
      selectedOrders.includes(id)
    );

    if (allSelected) {
      setSelectedOrders((previous) =>
        previous.filter((id) => !pageIds.includes(id))
      );
    } else {
      setSelectedOrders((previous) => [
        ...new Set([...previous, ...pageIds]),
      ]);
    }
  };

  // ------------------------------------------------
  // Bulk actions
  // ------------------------------------------------

  const handleBulkStatus = (status) => {
    if (!selectedOrders.length) return;

    selectedOrders.forEach((id) => {
      changeOrderStatus(id, status);
    });

    setSelectedOrders([]);
  };

  const exportOrders = (ordersToExport = filteredOrders) => {
    if (!ordersToExport.length) {
      window.alert("There are no orders to export.");
      return;
    }

    const headers = [
      "Order Number",
      "Customer",
      "Email",
      "Phone",
      "Dress Names",
      "Quantity",
      "Subtotal",
      "Discount",
      "Total",
      "Payment Method",
      "Payment Status",
      "Order Status",
      "Shipping Address",
      "Order Date",
    ];

    const rows = ordersToExport.map((order) => [
      order.orderNumber || order.id,
      order.customerName,
      order.customerEmail,
      order.customerPhone,
      (order.items || []).map((item) => item.dressName).join("; "),
      (order.items || []).reduce(
        (sum, item) => sum + Number(item.quantity || 0),
        0
      ),
      order.subtotal,
      order.discount,
      order.total,
      order.paymentMethod,
      order.paymentStatus,
      order.orderStatus,
      order.shippingAddress,
      formatDate(order.orderDate || order.createdAt),
    ]);

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const csvContent = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(",")),
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "smartstock-orders.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  // ------------------------------------------------
  // Cancel order
  // ------------------------------------------------

  const confirmCancellation = (orderId) => {
    if (!orderId) return;

    // Soft cancellation: the order remains in LocalStorage.
    cancelOrder(orderId);

    setCancelTarget(null);
    setSelectedOrders((previous) =>
      previous.filter((id) => id !== orderId)
    );
  };

  // ------------------------------------------------
  // Reset filters
  // ------------------------------------------------

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setPaymentFilter("All");
    setDateFrom("");
    setDateTo("");
    setCustomerFilter("All");
    setCategoryFilter("All");
    setMinAmount("");
    setMaxAmount("");
    setMethodFilter("All");
    setSortBy("newest");
    setCurrentPage(1);
  };

  // ------------------------------------------------
  // Render
  // ------------------------------------------------

  return (
    <div className="space-y-6 p-4 text-[var(--heading)] sm:p-6">
      {/* Page Header */}
      <OrderHeader onExport={exportOrders} />


      {/* ------------------------------------------ */}
      {/* Summary Cards */}
      <OrderSummary statistics={statistics} />

      {/* Charts */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <OrderOverview orders={orders} />
        </div>

        <div>
          <OrderStatusChart
            orders={orders}
            onStatusSelect={(status) => {
              setStatusFilter(status);
              setCurrentPage(1);
            }}
          />
        </div>
      </div>
      {/* Quick Actions */}
      <OrderQuickActions
        onViewAll={() => navigate("/admin/orders/all")}
        onTrackOrder={() => {
          const orderNumber = window.prompt("Enter Order ID to search:");
          if (orderNumber) {
            setSearch(orderNumber);
            setCurrentPage(1);
          }
        }}
        onManageReturns={() => navigate("/admin/orders/returns")}
        onDownloadReport={exportOrders}
      />


      {/* ------------------------------------------ */}
      {/* Orders Table */}
      {/* ------------------------------------------ */}

      <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">

        {/* Search and Filters */}
        <div className="space-y-4 border-b border-[var(--border)] p-4">
          <OrderFilters
            searchTerm={search}
            onSearchChange={(value) => {
              setSearch(value);
              setCurrentPage(1);
            }}
            statusFilter={statusFilter}
            onStatusChange={(value) => {
              setStatusFilter(value);
              setCurrentPage(1);
            }}
            paymentFilter={paymentFilter}
            onPaymentChange={(value) => {
              setPaymentFilter(value);
              setCurrentPage(1);
            }}
            dateFrom={dateFrom}
            onDateFromChange={value => { setDateFrom(value); setCurrentPage(1); }}
            dateTo={dateTo}
            onDateToChange={value => { setDateTo(value); setCurrentPage(1); }}
            customerFilter={customerFilter}
            onCustomerChange={value => { setCustomerFilter(value); setCurrentPage(1); }}
            customers={[...new Set(orders.map(order => order.customerName).filter(Boolean))].sort()}
            categoryFilter={categoryFilter}
            onCategoryChange={value => { setCategoryFilter(value); setCurrentPage(1); }}
            categories={[...new Set(dresses.map(dress => dress.category).filter(Boolean))].sort()}
            minAmount={minAmount}
            onMinAmountChange={value => { setMinAmount(value); setCurrentPage(1); }}
            maxAmount={maxAmount}
            onMaxAmountChange={value => { setMaxAmount(value); setCurrentPage(1); }}
            methodFilter={methodFilter}
            onMethodChange={value => { setMethodFilter(value); setCurrentPage(1); }}
            onReset={resetFilters}
          />

          <OrderSort
            sortBy={sortBy}
            onSortChange={(value) => {
              setSortBy(value);
              setCurrentPage(1);
            }}
          />
        </div>
        {/* Bulk Actions */}
        <div className="border-b border-[var(--border)] p-4">
          <BulkOrderActions
            selectedCount={selectedOrders.length}
            onConfirmSelected={() => handleBulkStatus("Confirmed")}
            onMarkProcessing={() => handleBulkStatus("Processing")}
            onExportSelected={() => {
              const selected = orders.filter((order) =>
                selectedOrders.includes(order.id)
              );
              exportOrders(selected);
            }}
            onCancelSelected={() => {
              const selected = orders.filter((order) =>
                selectedOrders.includes(order.id)
              );

              const confirmed = window.confirm(
                `Cancel ${selected.length} selected order(s)?`
              );

              if (confirmed) {
                selected.forEach((order) => cancelOrder(order.id));
                setSelectedOrders([]);
              }
            }}
            onClearSelection={() => setSelectedOrders([])}
          />
        </div>
        {/* Reusable Orders Table */}
        <OrderTable
          orders={paginatedOrders}
          selectedOrders={selectedOrders}
          onSelectOrder={toggleOrderSelection}
          onSelectAll={(checked) => {
            const pageIds = paginatedOrders.map((order) => order.id);

            setSelectedOrders((previous) =>
              checked
                ? [...new Set([...previous, ...pageIds])]
                : previous.filter((id) => !pageIds.includes(id))
            );
          }}
          onView={(order) => navigate(`/admin/orders/${order.id}`)}
          onEdit={(order) => navigate(`/admin/orders/${order.id}/edit`)}
          onCancel={(order) => setCancelTarget(order)}
          onSort={(field) => {
            const sortMap = {
              orderNumber: "newest",
              customerName: "customer-az",
              orderDate: sortBy === "newest" ? "oldest" : "newest",
              total: sortBy === "highest" ? "lowest" : "highest",
            };

            setSortBy(sortMap[field] || "newest");
            setCurrentPage(1);
          }}
          sortField={sortBy}
          sortDirection="asc"
          rowComponent={OrderTableRow}
        />
        {/* ---------------------------------------- */}
        <OrderPagination
          currentPage={safeCurrentPage}
          totalPages={totalPages}
          pageSize={pageSize}
          totalItems={filteredOrders.length}
          onPageChange={setCurrentPage}
          onPageSizeChange={(size) => {
            setPageSize(Number(size));
            setCurrentPage(1);
          }}
        />
      </div>
      {/* Order Details Modal */}
      {/* ------------------------------------------ */}

      {/* ------------------------------------------ */}
      <CancelOrderModal
        isOpen={Boolean(cancelTarget)}
        order={cancelTarget}
        onConfirm={confirmCancellation}
        onClose={() => setCancelTarget(null)}
      />
    </div>
  );
}















