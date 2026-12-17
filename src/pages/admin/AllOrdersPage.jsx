import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ShoppingBag, Plus, Download } from "lucide-react";

import useOrders from "../../hooks/useOrders";
import OrderFilters from "../../components/orders/OrderFilters";
import OrderTable from "../../components/orders/OrderTable";
import OrderPagination from "../../components/orders/OrderPagination";

const AllOrdersPage = () => {
  const navigate = useNavigate();
  const { orders, cancelOrder } = useOrders();

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [paymentFilter, setPaymentFilter] = useState("All");
  const [sortField, setSortField] = useState("orderDate");
  const [sortDirection, setSortDirection] = useState("desc");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const filteredOrders = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    const result = orders.filter((order) => {
      const matchesSearch =
        !search ||
        String(order.orderNumber || order.id).toLowerCase().includes(search) ||
        String(order.customerName || "").toLowerCase().includes(search) ||
        (order.items || []).some((item) =>
          String(item.dressName || "").toLowerCase().includes(search)
        );

      const matchesStatus =
        statusFilter === "All" || order.orderStatus === statusFilter;

      const matchesPayment =
        paymentFilter === "All" || order.paymentStatus === paymentFilter;

      return matchesSearch && matchesStatus && matchesPayment;
    });

    return [...result].sort((a, b) => {
      let first = a[sortField];
      let second = b[sortField];

      if (sortField === "orderDate") {
        first = new Date(a.orderDate || a.createdAt || 0).getTime();
        second = new Date(b.orderDate || b.createdAt || 0).getTime();
      }

      if (sortField === "total") {
        first = Number(first || 0);
        second = Number(second || 0);
      }

      if (typeof first === "string" && typeof second === "string") {
        first = first.toLowerCase();
        second = second.toLowerCase();
      }

      if (first < second) return sortDirection === "asc" ? -1 : 1;
      if (first > second) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });
  }, [orders, searchTerm, statusFilter, paymentFilter, sortField, sortDirection]);

  const totalPages = Math.max(1, Math.ceil(filteredOrders.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedOrders = filteredOrders.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection((current) => current === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setSearchTerm("");
    setStatusFilter("All");
    setPaymentFilter("All");
    setCurrentPage(1);
  };

  const handleCancel = (order) => {
    const confirmed = window.confirm(
      `Are you sure you want to cancel order ${order.orderNumber || order.id}?`
    );

    if (!confirmed) return;

    const success = cancelOrder(order.id, "Cancelled by administrator");

    if (success) {
      window.alert("Order cancelled successfully.");
    } else {
      window.alert("Could not cancel this order.");
    }
  };


  const exportOrders = () => {
    if (!orders.length) {
      window.alert("There are no orders to export.");
      return;
    }

    const headers = [
      "Order ID", "Customer Name", "Dress Name", "Order Date",
      "Quantity", "Total Amount", "Order Status", "Payment Status"
    ];

    const escapeCSV = (value) =>
      '"' + String(value ?? "").replace(/"/g, '""') + '"';

    const rows = orders.map((order) => [
      order.orderNumber || order.id,
      order.customerName || "",
      (order.items || []).map((item) => item.dressName).join(", "),
      order.orderDate || order.createdAt || "",
      (order.items || []).reduce(
        (sum, item) => sum + Number(item.quantity || 0), 0
      ),
      order.total || 0,
      order.orderStatus || "Pending",
      order.paymentStatus || "Pending"
    ]);

    const csv = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(","))
    ].join("\r\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "smartstock-all-orders.csv";
    link.click();
    URL.revokeObjectURL(url);
  };
  return (
    <div className="min-h-screen space-y-6 bg-[var(--background)] p-4 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[var(--light-beige)] p-3">
            <ShoppingBag size={24} className="text-[var(--primary)]" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[var(--heading)]">
              All Orders
            </h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Review and manage all customer orders.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => navigate("/admin/orders")}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--heading)] transition hover:bg-[var(--light-beige)]"
          >
            <ArrowLeft size={17} />
            Back to Orders Dashboard
          </button>
          <button
            type="button"
            onClick={exportOrders}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--heading)] transition hover:bg-[var(--light-beige)]"
          >
            <Download size={17} />
            Export Orders
          </button>

          <button
            type="button"
            onClick={() => navigate("/admin/orders/new")}
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[var(--hover)]"
          >
            <Plus size={17} />
            New Order
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <p className="text-sm text-[var(--text-secondary)]">Total Orders</p>
          <p className="mt-2 text-2xl font-bold text-[var(--heading)]">
            {orders.length}
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <p className="text-sm text-[var(--text-secondary)]">Pending Orders</p>
          <p className="mt-2 text-2xl font-bold text-[var(--heading)]">
            {orders.filter((order) => order.orderStatus === "Pending").length}
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <p className="text-sm text-[var(--text-secondary)]">Delivered Orders</p>
          <p className="mt-2 text-2xl font-bold text-[var(--heading)]">
            {orders.filter((order) => ["Delivered", "Completed"].includes(order.orderStatus)).length}
          </p>
        </div>
      </div>

      <OrderFilters
        searchTerm={searchTerm}
        onSearchChange={(value) => {
          setSearchTerm(value);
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
        onReset={resetFilters}
      />

      <OrderTable
        orders={paginatedOrders}
        onView={(order) => navigate(`/admin/orders/${order.id}`)}
        onEdit={(order) => navigate(`/admin/orders/${order.id}/edit`)}
        onCancel={handleCancel}
        onSort={handleSort}
        sortField={sortField}
        sortDirection={sortDirection}
      />

      <OrderPagination
        currentPage={safePage}
        totalPages={totalPages}
        pageSize={pageSize}
        totalItems={filteredOrders.length}
        onPageChange={setCurrentPage}
        onPageSizeChange={(size) => {
          setPageSize(size);
          setCurrentPage(1);
        }}
      />
    </div>
  );
};

export default AllOrdersPage;





