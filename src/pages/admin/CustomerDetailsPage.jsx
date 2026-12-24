import { useMemo } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  Pencil,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  ShoppingBag,
  Clock,
  Crown,
  FileText,
  UserRound,
} from "lucide-react";

import { getCustomers } from "../../data/customerStore";
import { getOrders } from "../../services/storage/orderStorage";
import useDresses from "../../hooks/useDresses";

// =====================================================
// HELPERS
// =====================================================

const normalize = (value) =>
  String(value || "")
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

const formatCurrency = (amount) =>
  `$${Number(amount || 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const getStatusClass = (status) => {
  const value = normalize(status);

  if (["completed", "paid", "delivered", "active"].includes(value)) {
    return "bg-green-100 text-green-700";
  }

  if (["pending", "processing", "partial"].includes(value)) {
    return "bg-amber-100 text-amber-700";
  }

  if (["cancelled", "failed", "returned", "refunded"].includes(value)) {
    return "bg-rose-100 text-rose-700";
  }

  return "bg-gray-100 text-gray-600";
};

// Find matching dress using ID, SKU or name
const findDress = (dresses, item, order = {}) => {
  const dressId = item?.dressId || item?.id || order?.dressId;

  if (dressId) {
    const byId = dresses.find((dress) => String(dress.id) === String(dressId));

    if (byId) return byId;
  }

  const sku = item?.sku || item?.skuId || order?.sku || order?.skuId;

  if (sku) {
    const bySku = dresses.find(
      (dress) =>
        normalize(dress.sku) === normalize(sku) ||
        normalize(dress.skuId) === normalize(sku),
    );

    if (bySku) return bySku;
  }

  const name =
    item?.dressName || item?.name || order?.dressName || order?.dress;

  if (name) {
    return dresses.find((dress) => normalize(dress.name) === normalize(name));
  }

  return null;
};

// =====================================================
// CUSTOMER DETAILS PAGE
// =====================================================

export default function CustomerDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { dresses = [] } = useDresses();

  const customer = getCustomers().find(
    (item) => String(item.id) === String(id),
  );

  const allOrders = getOrders();

  // =====================================================
  // CUSTOMER ORDERS
  // =====================================================

  const customerOrders = useMemo(() => {
    if (!customer) return [];

    return allOrders.filter((order) => isOrderForCustomer(order, customer));
  }, [allOrders, customer]);

  // =====================================================
  // ORDER HISTORY
  // =====================================================

  const orderHistory = useMemo(() => {
    return customerOrders.flatMap((order) => {
      const items =
        Array.isArray(order.items) && order.items.length > 0
          ? order.items
          : [
              {
                id: null,
                dressId: order.dressId,
                dressName: order.dressName,
                category: order.category,
                color: order.color,
                size: order.size,
                quantity: order.quantity,
                price: order.price,
                sku: order.sku || order.skuId,
              },
            ];

      const orderTotal = Number(
        order.total ??
          order.totalAmount ??
          order.grandTotal ??
          order.subtotal ??
          0,
      );

      return items.map((item, index) => {
        const quantity = Number(item.quantity || 1);
        const price = Number(item.price || 0);

        const dress = findDress(dresses, item, order);

        return {
          id: `${order.id}-${index}`,

          itemId: item.id || null,

          orderStorageId: order.id,

          orderId: order.orderNumber || order.id,

          dressId: item.dressId || order.dressId || dress?.id || null,

          dressName:
            item.dressName || order.dressName || dress?.name || "Unknown Dress",

          category: item.category || order.category || dress?.category || "—",

          color: item.color || order.color || dress?.color || "—",

          size: item.size || order.size || dress?.size || "—",

          sku:
            item.sku ||
            item.skuId ||
            order.sku ||
            order.skuId ||
            dress?.sku ||
            dress?.skuId ||
            "—",

          quantity,
          price,

          date: order.purchaseDate || order.createdAt || order.orderDate,

          amount:
            items.length === 1
              ? orderTotal || quantity * price
              : quantity * price,

          status: order.orderStatus || order.status || "Completed",

          paymentStatus: order.paymentStatus || "—",

          paymentMethod: order.paymentMethod || "—",
        };
      });
    });
  }, [customerOrders, dresses]);

  // =====================================================
  // LINKED ORDER KEYS
  // =====================================================

  const linkedOrderKeys = useMemo(() => {
    const keys = new Set();

    customerOrders.forEach((order) => {
      if (order.id) keys.add(String(order.id));

      if (order.orderNumber) {
        keys.add(String(order.orderNumber));
      }
    });

    return keys;
  }, [customerOrders]);

  // =====================================================
  // LEGACY PURCHASES
  // =====================================================

  const legacyPurchases = useMemo(() => {
    if (!customer || !Array.isArray(customer.purchases)) {
      return [];
    }

    return customer.purchases
      .filter((purchase) => {
        const key = String(
          purchase.orderStorageId || purchase.orderId || purchase.id || "",
        );

        return !key || !linkedOrderKeys.has(key);
      })
      .map((purchase, index) => {
        const dress = findDress(dresses, purchase);

        return {
          id: `legacy-${index}`,

          itemId: null,

          orderStorageId: null,

          orderId: purchase.orderId || purchase.id || `PUR-${index + 1}`,

          dressId: purchase.dressId || dress?.id || null,

          dressName:
            purchase.item ||
            purchase.dressName ||
            dress?.name ||
            "Unknown Dress",

          category: purchase.category || dress?.category || "—",

          color: purchase.color || dress?.color || "—",

          size: purchase.size || dress?.size || "—",

          sku:
            purchase.sku || purchase.skuId || dress?.sku || dress?.skuId || "—",

          quantity: Number(purchase.quantity || 1),

          price: Number(purchase.price || 0),

          date: purchase.date,

          amount: Number(
            purchase.amount ||
              Number(purchase.price || 0) * Number(purchase.quantity || 1),
          ),

          status: purchase.status || "Completed",

          paymentStatus: "—",

          paymentMethod: "—",
        };
      });
  }, [customer, linkedOrderKeys, dresses]);

  // =====================================================
  // COMPLETE PURCHASE HISTORY
  // =====================================================

  const purchaseHistory = useMemo(() => {
    return [...orderHistory, ...legacyPurchases].sort(
      (a, b) =>
        new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime(),
    );
  }, [orderHistory, legacyPurchases]);

  // =====================================================
  // CUSTOMER SUMMARY
  // =====================================================

  const displayedOrderCount = purchaseHistory.length;

  const displayedTotalSpent = purchaseHistory.reduce(
    (sum, purchase) => sum + Number(purchase.amount || 0),
    0,
  );

  const firstOrderDate = purchaseHistory.length
    ? purchaseHistory.reduce((oldest, purchase) => {
        if (!purchase.date) return oldest;

        if (!oldest) return purchase.date;

        return new Date(purchase.date) < new Date(oldest)
          ? purchase.date
          : oldest;
      }, null)
    : null;

  // =====================================================
  // EDIT PURCHASE
  // =====================================================

  const handleEditPurchase = (purchase) => {
    if (!purchase.orderStorageId) {
      alert(
        "This is an old purchase record without a linked order. It cannot be edited from this page.",
      );

      return;
    }

    // Send order ID and item ID through URL.
    // This prevents losing edit information during navigation.
    const params = new URLSearchParams();

    params.set("orderId", String(purchase.orderStorageId));

    if (purchase.itemId) {
      params.set("itemId", String(purchase.itemId));
    }

    navigate(`/admin/customers/${customer.id}/edit?${params.toString()}`, {
      state: {
        editOrderId: purchase.orderStorageId,
        editPurchaseItemId: purchase.itemId || null,
        editMode: "purchase",
      },
    });
  };

  // =====================================================
  // CUSTOMER NOT FOUND
  // =====================================================

  if (!customer) {
    return (
      <main className="min-h-screen bg-[var(--background)] p-6 sm:p-8">
        <h1 className="text-2xl font-semibold text-[var(--heading)]">
          Customer not found
        </h1>

        <Link
          to="/admin/customers"
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary)] hover:underline"
        >
          <ArrowLeft size={16} />
          Back to Customers
        </Link>
      </main>
    );
  }

  // =====================================================
  // PAGE UI
  // =====================================================

  return (
    <main className="min-h-screen bg-[var(--background)] p-4 sm:p-6 lg:p-8">
      {/* HEADER */}

      <div className="mb-6">
        <Link
          to="/admin/customers"
          className="mb-4 inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] transition hover:text-[var(--primary)]"
        >
          <ArrowLeft size={17} />
          Back to Customers
        </Link>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[var(--heading)]">
              Customer Details
            </h1>

            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              View customer profile, purchase history and activities.
            </p>
          </div>

          <Link
            to={`/admin/customers/${customer.id}/edit`}
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
          >
            <Pencil size={16} />
            Edit Customer
          </Link>
        </div>
      </div>

      {/* CUSTOMER PROFILE */}

      <section className="mb-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center gap-5">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[var(--light-beige)]">
            {customer.avatar ? (
              <img
                src={customer.avatar}
                alt={customer.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <UserRound size={42} className="text-[var(--primary)]" />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-2xl font-bold text-[var(--heading)]">
                {customer.name}
              </h2>

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusClass(
                  customer.status,
                )}`}
              >
                {customer.status || "Active"}
              </span>

              {customer.segment === "VIP" && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
                  <Crown size={13} />
                  VIP Customer
                </span>
              )}
            </div>

            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Customer ID: {customer.id}
            </p>

            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Customer Segment: {customer.segment || "Regular"}
            </p>
          </div>
        </div>
      </section>

      {/* SUMMARY CARDS */}

      <section className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[var(--text-secondary)]">Total Orders</p>

            <ShoppingBag size={20} className="text-[var(--primary)]" />
          </div>

          <h3 className="mt-3 text-2xl font-bold text-[var(--heading)]">
            {displayedOrderCount}
          </h3>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[var(--text-secondary)]">Total Spent</p>

            <Crown size={20} className="text-[var(--primary)]" />
          </div>

          <h3 className="mt-3 text-2xl font-bold text-[var(--heading)]">
            {formatCurrency(displayedTotalSpent)}
          </h3>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[var(--text-secondary)]">
              Customer Since
            </p>

            <CalendarDays size={20} className="text-[var(--primary)]" />
          </div>

          <h3 className="mt-3 text-lg font-bold text-[var(--heading)]">
            {formatDate(
              customer.createdAt || customer.joinDate || firstOrderDate,
            )}
          </h3>
        </div>
      </section>

      {/* CONTACT INFORMATION */}

      <section className="mb-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center gap-2">
          <UserRound size={19} className="text-[var(--primary)]" />

          <h2 className="text-lg font-bold text-[var(--heading)]">
            Contact Information
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex items-start gap-3">
            <Mail size={19} className="mt-1 text-[var(--primary)]" />

            <div>
              <p className="text-xs text-[var(--text-secondary)]">
                Email Address
              </p>

              <p className="mt-1 break-all text-sm font-medium text-[var(--heading)]">
                {customer.email || "—"}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone size={19} className="mt-1 text-[var(--primary)]" />

            <div>
              <p className="text-xs text-[var(--text-secondary)]">
                Phone Number
              </p>

              <p className="mt-1 text-sm font-medium text-[var(--heading)]">
                {customer.phone || "—"}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin size={19} className="mt-1 text-[var(--primary)]" />

            <div>
              <p className="text-xs text-[var(--text-secondary)]">Location</p>

              <p className="mt-1 text-sm font-medium text-[var(--heading)]">
                {[customer.city, customer.address].filter(Boolean).join(", ") ||
                  "—"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PURCHASE HISTORY */}

      <section className="mb-6 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <ShoppingBag size={19} className="text-[var(--primary)]" />

            <div>
              <h2 className="text-lg font-bold text-[var(--heading)]">
                Purchase History
              </h2>

              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                {purchaseHistory.length} purchase record(s)
              </p>
            </div>
          </div>

          <Link
            to={`/admin/customers/${customer.id}/edit`}
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
          >
            <ShoppingBag size={15} />
            Add Purchase
          </Link>
        </div>

        {purchaseHistory.length === 0 ? (
          <div className="p-10 text-center">
            <ShoppingBag
              size={35}
              className="mx-auto text-[var(--text-secondary)]"
            />

            <h3 className="mt-3 font-semibold text-[var(--heading)]">
              No Purchase History
            </h3>

            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              This customer has not made any purchases yet.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] text-left">
              <thead className="bg-[var(--background)]">
                <tr className="text-xs font-semibold text-[var(--text-secondary)]">
                  <th className="px-5 py-4">Order ID</th>
                  <th className="px-5 py-4">Item Details</th>
                  <th className="px-5 py-4">SKU ID</th>
                  <th className="px-5 py-4">Quantity</th>
                  <th className="px-5 py-4">Date</th>
                  <th className="px-5 py-4">Amount</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[var(--border)]">
                {purchaseHistory.map((purchase) => (
                  <tr
                    key={purchase.id}
                    className="transition hover:bg-[var(--background)]"
                  >
                    <td className="px-5 py-4">
                      <span className="text-sm font-semibold text-[var(--primary)]">
                        {purchase.orderId}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-[var(--heading)]">
                        {purchase.dressName}
                      </p>

                      <p className="mt-1 text-xs text-[var(--text-secondary)]">
                        {purchase.category} · {purchase.color} · {purchase.size}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      {purchase.dressId ? (
                        <Link
                          to={`/admin/dresses/${purchase.dressId}`}
                          title="View Complete Dress Details"
                          className="inline-flex items-center rounded-lg bg-[var(--light-beige)] px-3 py-2 text-sm font-semibold text-[var(--primary)] transition-all duration-300 hover:bg-[var(--primary)] hover:text-white"
                        >
                          {purchase.sku}
                        </Link>
                      ) : (
                        <span className="text-sm text-[var(--text-secondary)]">
                          {purchase.sku}
                        </span>
                      )}
                    </td>

                    <td className="px-5 py-4 text-sm font-medium text-[var(--heading)]">
                      {purchase.quantity}
                    </td>

                    <td className="px-5 py-4 text-sm text-[var(--text-secondary)]">
                      {formatDate(purchase.date)}
                    </td>

                    <td className="px-5 py-4 text-sm font-semibold text-[var(--heading)]">
                      {formatCurrency(purchase.amount)}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusClass(
                          purchase.status,
                        )}`}
                      >
                        {purchase.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      {purchase.orderStorageId ? (
                        <button
                          type="button"
                          onClick={() => handleEditPurchase(purchase)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-3 py-2 text-xs font-semibold text-[var(--primary)] transition hover:bg-[var(--light-beige)]"
                        >
                          <Pencil size={14} />
                          Edit
                        </button>
                      ) : (
                        <span className="text-xs text-[var(--text-secondary)]">
                          Legacy record
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* ACTIVITY TIMELINE */}

      <section className="mb-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center gap-2">
          <Clock size={19} className="text-[var(--primary)]" />

          <h2 className="text-lg font-bold text-[var(--heading)]">
            Activity Timeline
          </h2>
        </div>

        {customer.activities?.length ? (
          <div className="space-y-5">
            {customer.activities.map((activity, index) => (
              <div key={activity.id || index} className="flex gap-3">
                <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--light-beige)]">
                  <Clock size={16} className="text-[var(--primary)]" />
                </div>

                <div className="min-w-0 flex-1 border-b border-[var(--border)] pb-4 last:border-0">
                  <p className="text-sm font-semibold text-[var(--heading)]">
                    {activity.title || activity.action || "Activity"}
                  </p>

                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {activity.description || activity.note || ""}
                  </p>

                  <p className="mt-2 text-xs text-[var(--text-secondary)]">
                    {formatDate(activity.date || activity.createdAt)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="py-5 text-center text-sm text-[var(--text-secondary)]">
            No activity recorded yet.
          </p>
        )}
      </section>

      {/* CUSTOMER NOTES */}

      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
        <div className="mb-4 flex items-center gap-2">
          <FileText size={19} className="text-[var(--primary)]" />

          <h2 className="text-lg font-bold text-[var(--heading)]">
            Customer Notes
          </h2>
        </div>

        <p className="whitespace-pre-wrap text-sm leading-7 text-[var(--text-secondary)]">
          {customer.notes || "No notes available for this customer."}
        </p>
      </section>
    </main>
  );
}
