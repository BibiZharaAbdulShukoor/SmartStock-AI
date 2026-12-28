import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { collection, getDocs, doc, getDoc } from "firebase/firestore";
import { auth, db } from "../../firebase/firebase";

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
  Archive,
  ArchiveRestore,
  Trash2,
  AlertTriangle,
  ArchiveX,
} from "lucide-react";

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
import AssignStaffModal from "../../components/orders/AssignStaffModal";

// --------------------------------------------------
// Helpers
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
    Completed:
      "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
    Delivered:
      "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
    Pending:
      "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300",
    Confirmed:
      "bg-lime-100 text-lime-800 dark:bg-lime-900/30 dark:text-lime-300",
    Processing:
      "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
    Shipped: "bg-sky-100 text-sky-800 dark:bg-sky-900/30 dark:text-sky-300",
    Cancelled: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
    Returned:
      "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300",
  };

  return (
    styles[status] ||
    "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-200"
  );
};

const getPaymentClass = (status = "") => {
  const styles = {
    Paid: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
    Pending:
      "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300",
    Partial: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
    Failed: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
    Refunded:
      "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300",
  };

  return (
    styles[status] ||
    "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-200"
  );
};

// --------------------------------------------------
// Status Badge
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
// Archive Confirmation Modal
// --------------------------------------------------

function ArchiveConfirmModal({ order, onConfirm, onClose }) {
  if (!order) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600">
              <Archive size={22} />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-[var(--heading)]">
                Archive Order?
              </h2>

              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Move this cancelled order to archive.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-[var(--text-secondary)] hover:bg-[var(--background)]"
          >
            <X size={19} />
          </button>
        </div>

        <div className="mt-5 rounded-xl bg-[var(--background)] p-4">
          <p className="text-sm text-[var(--text-secondary)]">
            Order Reference
          </p>

          <p className="mt-1 font-semibold text-[var(--heading)]">
            {order.orderNumber || order.id}
          </p>

          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Customer: {order.customerName || "Not specified"}
          </p>
        </div>

        <p className="mt-4 text-sm leading-6 text-[var(--text-secondary)]">
          This order will disappear from the active orders list, but all its
          information and history will remain محفوظ.
        </p>

        <div className="mt-6 flex justify-end gap-3 border-t border-[var(--border)] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-medium text-[var(--heading)] hover:bg-[var(--background)]"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={() => onConfirm(order.id)}
            className="flex items-center gap-2 rounded-xl bg-amber-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-amber-700"
          >
            <Archive size={16} />
            Archive Order
          </button>
        </div>
      </div>
    </div>
  );
}

// --------------------------------------------------
// Permanent Delete Confirmation Modal
// --------------------------------------------------

function DeleteConfirmModal({ order, onConfirm, onClose }) {
  if (!order) return null;

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-500/10 text-red-500">
              <AlertTriangle size={22} />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-[var(--heading)]">
                Permanently Delete?
              </h2>

              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                This action cannot be undone.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-[var(--text-secondary)] hover:bg-[var(--background)]"
          >
            <X size={19} />
          </button>
        </div>

        <div className="mt-5 rounded-xl bg-red-500/5 p-4">
          <p className="text-sm text-[var(--text-secondary)]">
            Order Reference
          </p>

          <p className="mt-1 font-semibold text-[var(--heading)]">
            {order.orderNumber || order.id}
          </p>

          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Customer: {order.customerName || "Not specified"}
          </p>
        </div>

        <p className="mt-4 text-sm leading-6 text-red-600">
          Are you sure? All order information and history will be permanently
          deleted from LocalStorage.
        </p>

        <div className="mt-6 flex justify-end gap-3 border-t border-[var(--border)] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-medium text-[var(--heading)] hover:bg-[var(--background)]"
          >
            Keep Order
          </button>

          <button
            type="button"
            onClick={() => onConfirm(order.id)}
            className="flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
          >
            <Trash2 size={16} />
            Delete Permanently
          </button>
        </div>
      </div>
    </div>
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
    archiveOrder,
    restoreOrder,
    removeOrder,
    assignStaffToOrder,
    removeStaffFromOrder,
  } = useOrders();

  const { dresses = [] } = useDresses();

  // Search and filters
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

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Selection
  const [selectedOrders, setSelectedOrders] = useState([]);

  // Modals
  const [cancelTarget, setCancelTarget] = useState(null);
  const [archiveTarget, setArchiveTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [assigningOrder, setAssigningOrder] = useState(null);
  const [staffList, setStaffList] = useState([]);
  const [staffLoading, setStaffLoading] = useState(true);
  const [staffError, setStaffError] = useState("");

  // Page tab
  const [activeTab, setActiveTab] = useState("active");

  // Chart period
  const [chartPeriod, setChartPeriod] = useState("30");

  // --------------------------------------------------
  // Load Staff and Manager Accounts from Firestore
  // --------------------------------------------------

  useEffect(() => {
    let mounted = true;

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!mounted) return;

      if (!user) {
        setStaffList([]);
        setStaffError("You must be logged in to load staff accounts.");
        setStaffLoading(false);
        console.error("Staff loading stopped: No authenticated user.");
        return;
      }

      setStaffLoading(true);
      setStaffError("");
      setStaffList([]);

      try {
        console.log("Authenticated user UID:", user.uid);
        console.log("Firebase project:", db.app.options.projectId);

        // First verify the currently authenticated user's Firestore document.
        const adminRef = doc(db, "users", user.uid);
        const adminSnapshot = await getDoc(adminRef);

        if (!adminSnapshot.exists()) {
          throw new Error(
            `No Firestore users document found for authenticated UID: ${user.uid}`,
          );
        }

        const adminData = adminSnapshot.data() || {};
        const adminRole = String(adminData.role || "")
          .trim()
          .toLowerCase();
        const adminStatus = String(adminData.status || "")
          .trim()
          .toLowerCase();

        console.log("Authenticated Firestore profile:", {
          uid: user.uid,
          role: adminRole,
          status: adminStatus,
        });

        if (adminRole !== "admin" || adminStatus !== "active") {
          throw new Error(
            `This account is not an active admin. Current role: ${adminRole || "missing"}, status: ${adminStatus || "missing"}`,
          );
        }

        // Now load all users. Firestore rules must allow active admins to list users.
        const snapshot = await getDocs(collection(db, "users"));

        const activeStaff = snapshot.docs
          .map((userDocument) => {
            const data = userDocument.data() || {};

            const role = String(data.role || "")
              .trim()
              .toLowerCase();

            const status = String(data.status || "")
              .trim()
              .toLowerCase();

            return {
              id: String(data.uid || userDocument.id),
              name: data.fullName || data.name || data.email || "Unnamed Staff",
              email: data.email || "",
              role,
              status,
            };
          })
          .filter(
            (person) =>
              ["staff", "manager"].includes(person.role) &&
              person.status === "active" &&
              Boolean(person.id),
          )
          .map((person) => ({
            ...person,
            role: person.role === "manager" ? "Manager" : "Staff",
          }))
          .sort((a, b) => a.name.localeCompare(b.name));

        if (!mounted) return;

        setStaffList(activeStaff);
        console.log("Active staff accounts loaded:", activeStaff);
      } catch (error) {
        console.error("Unable to load staff accounts:", error);
        console.error("Firebase error code:", error.code || "No Firebase code");
        console.error("Firebase error message:", error.message);

        if (!mounted) return;

        setStaffList([]);

        if (error.code === "permission-denied") {
          setStaffError(
            "Firestore permission denied. The authenticated admin cannot read the users collection. Check the published Firestore Rules and Firebase project.",
          );
        } else {
          setStaffError(error.message || "Unable to load staff accounts.");
        }
      } finally {
        if (mounted) {
          setStaffLoading(false);
        }
      }
    });

    return () => {
      mounted = false;
      unsubscribe();
    };
  }, []);

  // --------------------------------------------------
  // Assign Staff
  // --------------------------------------------------

  const handleAssignStaff = (staffMember) => {
    if (!assigningOrder || !staffMember) return;

    const assignedBy =
      auth.currentUser?.displayName || auth.currentUser?.email || "Admin";

    const success = assignStaffToOrder(
      assigningOrder.id || assigningOrder.orderNumber,
      staffMember,
      assignedBy,
    );

    if (success) {
      setAssigningOrder(null);
    } else {
      window.alert("Staff assignment could not be saved. Please try again.");
    }
  };

  const handleRemoveStaff = () => {
    if (!assigningOrder) return;

    const success = removeStaffFromOrder(assigningOrder.id);

    if (success) {
      setAssigningOrder(null);
    } else {
      window.alert("Staff assignment could not be removed. Please try again.");
    }
  };

  // Separate active and archived orders
  const activeOrders = useMemo(
    () => orders.filter((order) => !order.isArchived),
    [orders],
  );

  const archivedOrders = useMemo(
    () => orders.filter((order) => order.isArchived === true),
    [orders],
  );

  const displayedOrders =
    activeTab === "archived" ? archivedOrders : activeOrders;

  // ------------------------------------------------
  // Filter and Search
  // ------------------------------------------------

  const filteredOrders = useMemo(() => {
    let result = [...displayedOrders];

    const query = search.trim().toLowerCase();

    if (query) {
      result = result.filter((order) => {
        const items = (order.items || [])
          .map((item) => item.dressName || "")
          .join(" ");

        return (
          String(order.orderNumber || order.id || "")
            .toLowerCase()
            .includes(query) ||
          String(order.customerName || "")
            .toLowerCase()
            .includes(query) ||
          String(order.customerEmail || "")
            .toLowerCase()
            .includes(query) ||
          String(order.customerPhone || "")
            .toLowerCase()
            .includes(query) ||
          items.toLowerCase().includes(query) ||
          String(order.assignedStaffName || "")
            .toLowerCase()
            .includes(query)
        );
      });
    }

    if (statusFilter !== "All") {
      result = result.filter((order) => order.orderStatus === statusFilter);
    }

    if (paymentFilter !== "All") {
      result = result.filter((order) => order.paymentStatus === paymentFilter);
    }

    if (dateFrom) {
      result = result.filter(
        (order) =>
          new Date(order.orderDate || order.createdAt) >=
          new Date(dateFrom + "T00:00:00"),
      );
    }

    if (dateTo) {
      result = result.filter(
        (order) =>
          new Date(order.orderDate || order.createdAt) <=
          new Date(dateTo + "T23:59:59"),
      );
    }

    if (customerFilter !== "All") {
      result = result.filter((order) => order.customerName === customerFilter);
    }

    if (categoryFilter !== "All") {
      result = result.filter((order) =>
        (order.items || []).some((item) => {
          const dress = dresses.find(
            (d) => String(d.id) === String(item.dressId),
          );

          return (
            item.category === categoryFilter ||
            item.dressCategory === categoryFilter ||
            dress?.category === categoryFilter
          );
        }),
      );
    }

    if (minAmount !== "") {
      result = result.filter(
        (order) => Number(order.total || 0) >= Number(minAmount),
      );
    }

    if (maxAmount !== "") {
      result = result.filter(
        (order) => Number(order.total || 0) <= Number(maxAmount),
      );
    }

    if (methodFilter !== "All") {
      result = result.filter((order) => order.paymentMethod === methodFilter);
    }

    result.sort((a, b) => {
      switch (sortBy) {
        case "oldest":
          return (
            new Date(a.orderDate || a.createdAt) -
            new Date(b.orderDate || b.createdAt)
          );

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
          return (
            new Date(b.orderDate || b.createdAt) -
            new Date(a.orderDate || a.createdAt)
          );
      }
    });

    return result;
  }, [
    displayedOrders,
    search,
    statusFilter,
    paymentFilter,
    dateFrom,
    dateTo,
    customerFilter,
    categoryFilter,
    minAmount,
    maxAmount,
    methodFilter,
    sortBy,
    dresses,
  ]);

  // ------------------------------------------------
  // Pagination
  // ------------------------------------------------

  const totalPages = Math.max(1, Math.ceil(filteredOrders.length / pageSize));

  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedOrders = filteredOrders.slice(
    (safeCurrentPage - 1) * pageSize,
    safeCurrentPage * pageSize,
  );

  // ------------------------------------------------
  // Chart Data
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
            ? date.toLocaleDateString("en-US", {
                weekday: "short",
              })
            : date.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              }),
        orders: 0,
        revenue: 0,
      });
    }

    activeOrders.forEach((order) => {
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
  }, [activeOrders, chartPeriod]);

  // ------------------------------------------------
  // Selection
  // ------------------------------------------------

  const toggleOrderSelection = (id) => {
    setSelectedOrders((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    );
  };

  // ------------------------------------------------
  // Bulk Actions
  // ------------------------------------------------

  const handleBulkStatus = (status) => {
    if (!selectedOrders.length) return;

    selectedOrders.forEach((id) => {
      changeOrderStatus(id, status);
    });

    setSelectedOrders([]);
  };

  // ------------------------------------------------
  // CSV Export
  // ------------------------------------------------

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
      "Assigned Staff",
      "Shipping Address",
      "Order Date",
      "Archived",
    ];

    const rows = ordersToExport.map((order) => [
      order.orderNumber || order.id,
      order.customerName,
      order.customerEmail,
      order.customerPhone,
      (order.items || []).map((item) => item.dressName).join("; "),
      (order.items || []).reduce(
        (sum, item) => sum + Number(item.quantity || 0),
        0,
      ),
      order.subtotal,
      order.discount,
      order.total,
      order.paymentMethod,
      order.paymentStatus,
      order.orderStatus,
      order.assignedStaffName || "",
      order.shippingAddress,
      formatDate(order.orderDate || order.createdAt),
      order.isArchived ? "Yes" : "No",
    ]);

    const escapeCSV = (value) => `"${String(value ?? "").replace(/"/g, '""')}"`;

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
    link.download =
      activeTab === "archived"
        ? "smartstock-archived-orders.csv"
        : "smartstock-orders.csv";

    link.click();

    URL.revokeObjectURL(url);
  };

  // ------------------------------------------------
  // Cancellation
  // ------------------------------------------------

  const confirmCancellation = (orderId) => {
    if (!orderId) return;

    const success = cancelOrder(orderId);

    if (success) {
      setCancelTarget(null);
      setSelectedOrders((previous) => previous.filter((id) => id !== orderId));
    }
  };

  // ------------------------------------------------
  // Archive
  // ------------------------------------------------

  const confirmArchive = (orderId) => {
    if (!orderId) return;

    const success = archiveOrder(orderId);

    if (success) {
      setArchiveTarget(null);
      setSelectedOrders((previous) => previous.filter((id) => id !== orderId));
    } else {
      window.alert("Only cancelled orders can be archived.");
    }
  };

  // ------------------------------------------------
  // Restore
  // ------------------------------------------------

  const handleRestore = (order) => {
    if (!order) return;

    const success = restoreOrder(order.id);

    if (success) {
      window.alert("Order restored successfully.");
    }
  };

  // ------------------------------------------------
  // Permanent Delete
  // ------------------------------------------------

  const confirmPermanentDelete = (orderId) => {
    if (!orderId) return;

    const success = removeOrder(orderId);

    if (success) {
      setDeleteTarget(null);
      window.alert("Order permanently deleted.");
    }
  };

  // ------------------------------------------------
  // Reset Filters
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
    setSelectedOrders([]);
  };

  // ------------------------------------------------
  // Change Tab
  // ------------------------------------------------

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setCurrentPage(1);
    setSelectedOrders([]);
    resetFilters();
  };

  // ------------------------------------------------
  // Render
  // ------------------------------------------------

  return (
    <div className="space-y-6 p-4 text-[var(--heading)] sm:p-6">
      <OrderHeader onExport={exportOrders} />

      {activeTab === "active" && <OrderSummary statistics={statistics} />}

      {activeTab === "active" && (
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <OrderOverview orders={activeOrders} />
          </div>

          <div>
            <OrderStatusChart
              orders={activeOrders}
              onStatusSelect={(status) => {
                setStatusFilter(status);
                setCurrentPage(1);
              }}
            />
          </div>
        </div>
      )}

      {activeTab === "active" && (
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
      )}

      {/* Active / Archived Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <div>
          <h2 className="text-lg font-bold text-[var(--heading)]">
            Order Management
          </h2>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Manage your orders and archived records.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleTabChange("active")}
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
              activeTab === "active"
                ? "bg-[var(--primary)] text-white"
                : "border border-[var(--border)] text-[var(--heading)] hover:bg-[var(--background)]"
            }`}
          >
            <ShoppingBag size={17} />
            Active Orders
            <span className="rounded-full bg-black/10 px-2 py-0.5 text-xs">
              {activeOrders.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleTabChange("archived")}
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
              activeTab === "archived"
                ? "bg-[var(--primary)] text-white"
                : "border border-[var(--border)] text-[var(--heading)] hover:bg-[var(--background)]"
            }`}
          >
            <Archive size={17} />
            Archived Orders
            <span className="rounded-full bg-black/10 px-2 py-0.5 text-xs">
              {archivedOrders.length}
            </span>
          </button>
        </div>
      </div>

      {/* Orders Table */}
      <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[var(--light-beige)] p-2.5 text-[var(--primary)]">
              {activeTab === "active" ? (
                <ShoppingBag size={21} />
              ) : (
                <Archive size={21} />
              )}
            </div>

            <div>
              <h3 className="font-semibold text-[var(--heading)]">
                {activeTab === "active"
                  ? "All Active Orders"
                  : "Archived Orders"}
              </h3>

              <p className="text-xs text-[var(--text-secondary)]">
                {filteredOrders.length} orders found
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => exportOrders()}
            className="flex items-center gap-2 rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-medium text-[var(--heading)] transition hover:bg-[var(--background)]"
          >
            <Download size={17} />
            Export CSV
          </button>
        </div>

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
            onDateFromChange={(value) => {
              setDateFrom(value);
              setCurrentPage(1);
            }}
            dateTo={dateTo}
            onDateToChange={(value) => {
              setDateTo(value);
              setCurrentPage(1);
            }}
            customerFilter={customerFilter}
            onCustomerChange={(value) => {
              setCustomerFilter(value);
              setCurrentPage(1);
            }}
            customers={[
              ...new Set(
                displayedOrders
                  .map((order) => order.customerName)
                  .filter(Boolean),
              ),
            ].sort()}
            categoryFilter={categoryFilter}
            onCategoryChange={(value) => {
              setCategoryFilter(value);
              setCurrentPage(1);
            }}
            categories={[
              ...new Set(
                dresses.map((dress) => dress.category).filter(Boolean),
              ),
            ].sort()}
            minAmount={minAmount}
            onMinAmountChange={(value) => {
              setMinAmount(value);
              setCurrentPage(1);
            }}
            maxAmount={maxAmount}
            onMaxAmountChange={(value) => {
              setMaxAmount(value);
              setCurrentPage(1);
            }}
            methodFilter={methodFilter}
            onMethodChange={(value) => {
              setMethodFilter(value);
              setCurrentPage(1);
            }}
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
        {activeTab === "active" && (
          <div className="border-b border-[var(--border)] p-4">
            <BulkOrderActions
              selectedCount={selectedOrders.length}
              onConfirmSelected={() => handleBulkStatus("Confirmed")}
              onMarkProcessing={() => handleBulkStatus("Processing")}
              onExportSelected={() => {
                const selected = activeOrders.filter((order) =>
                  selectedOrders.includes(order.id),
                );

                exportOrders(selected);
              }}
              onCancelSelected={() => {
                const selected = activeOrders.filter((order) =>
                  selectedOrders.includes(order.id),
                );

                const confirmed = window.confirm(
                  `Cancel ${selected.length} selected order(s)?`,
                );

                if (confirmed) {
                  selected.forEach((order) => cancelOrder(order.id));
                  setSelectedOrders([]);
                }
              }}
              onClearSelection={() => setSelectedOrders([])}
            />
          </div>
        )}

        {/* Active Orders Table */}
        {activeTab === "active" && (
          <OrderTable
            orders={paginatedOrders}
            selectedOrders={selectedOrders}
            onSelectOrder={toggleOrderSelection}
            onSelectAll={(checked) => {
              const pageIds = paginatedOrders.map((order) => order.id);

              setSelectedOrders((previous) =>
                checked
                  ? [...new Set([...previous, ...pageIds])]
                  : previous.filter((id) => !pageIds.includes(id)),
              );
            }}
            onView={(order) => navigate(`/admin/orders/${order.id}`)}
            onEdit={(order) => navigate(`/admin/orders/${order.id}/edit`)}
            onCancel={(order) => setCancelTarget(order)}
            onArchive={(order) => setArchiveTarget(order)}
            onAssignStaff={(order) => setAssigningOrder(order)}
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
        )}

        {/* Archived Orders Table */}
        {activeTab === "archived" && (
          <div className="overflow-x-auto">
            {paginatedOrders.length === 0 ? (
              <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                <div className="mb-4 rounded-2xl bg-[var(--background)] p-5 text-[var(--text-secondary)]">
                  <ArchiveX size={34} />
                </div>

                <h3 className="text-lg font-semibold text-[var(--heading)]">
                  No Archived Orders
                </h3>

                <p className="mt-2 max-w-sm text-sm text-[var(--text-secondary)]">
                  Cancelled orders that you archive will appear here.
                </p>
              </div>
            ) : (
              <table className="w-full min-w-[1120px] text-left text-sm">
                <thead className="bg-[var(--background)] text-[var(--text-secondary)]">
                  <tr>
                    <th className="px-5 py-4 font-semibold">Order</th>
                    <th className="px-5 py-4 font-semibold">Customer</th>
                    <th className="px-5 py-4 font-semibold">Order Date</th>
                    <th className="px-5 py-4 font-semibold">Total</th>
                    <th className="px-5 py-4 font-semibold">Status</th>
                    <th className="px-5 py-4 font-semibold">Assigned Staff</th>
                    <th className="px-5 py-4 font-semibold">Archived Date</th>
                    <th className="px-5 py-4 text-right font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[var(--border)]">
                  {paginatedOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="transition hover:bg-[var(--background)]"
                    >
                      <td className="px-5 py-4">
                        <p className="font-semibold text-[var(--heading)]">
                          {order.orderNumber || order.id}
                        </p>

                        <p className="mt-1 text-xs text-[var(--text-secondary)]">
                          {order.id}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-medium text-[var(--heading)]">
                          {order.customerName || "Unknown"}
                        </p>

                        <p className="mt-1 text-xs text-[var(--text-secondary)]">
                          {order.customerEmail || "—"}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-[var(--text-secondary)]">
                        {formatDate(order.orderDate || order.createdAt)}
                      </td>

                      <td className="px-5 py-4 font-semibold text-[var(--heading)]">
                        {currency(order.total)}
                      </td>

                      <td className="px-5 py-4">
                        <StatusBadge status={order.orderStatus} />
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex min-w-[150px] flex-col items-start gap-1.5">
                          <span className="text-xs font-semibold text-[var(--primary)]">
                            {order.assignedStaffName || "Not assigned"}
                          </span>

                          <button
                            type="button"
                            onClick={() => setAssigningOrder(order)}
                            className="rounded-lg border border-[var(--border)] px-2.5 py-1.5 text-xs font-semibold text-[var(--primary)] hover:bg-[var(--light-beige)]"
                          >
                            {order.assignedStaffName
                              ? "Change"
                              : "Assign Staff"}
                          </button>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-[var(--text-secondary)]">
                        {formatDate(order.archivedAt)}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              navigate(`/admin/orders/${order.id}`)
                            }
                            title="View Order"
                            className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50 dark:hover:bg-blue-900/20"
                          >
                            <Eye size={17} />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleRestore(order)}
                            title="Restore Order"
                            className="rounded-lg p-2 text-green-600 transition hover:bg-green-50 dark:hover:bg-green-900/20"
                          >
                            <ArchiveRestore size={17} />
                          </button>

                          <button
                            type="button"
                            onClick={() => setDeleteTarget(order)}
                            title="Permanently Delete"
                            className="rounded-lg p-2 text-red-600 transition hover:bg-red-50 dark:hover:bg-red-900/20"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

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

      {/* Modals */}
      <CancelOrderModal
        isOpen={Boolean(cancelTarget)}
        order={cancelTarget}
        onConfirm={confirmCancellation}
        onClose={() => setCancelTarget(null)}
      />

      <ArchiveConfirmModal
        order={archiveTarget}
        onConfirm={confirmArchive}
        onClose={() => setArchiveTarget(null)}
      />

      <DeleteConfirmModal
        order={deleteTarget}
        onConfirm={confirmPermanentDelete}
        onClose={() => setDeleteTarget(null)}
      />

      <AssignStaffModal
        order={assigningOrder}
        staff={staffList}
        loading={staffLoading}
        error={staffError}
        onAssign={handleAssignStaff}
        onRemove={handleRemoveStaff}
        onClose={() => setAssigningOrder(null)}
      />
    </div>
  );
}
