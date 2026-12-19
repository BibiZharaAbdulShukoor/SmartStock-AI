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
import { Link, useNavigate, useParams } from "react-router-dom";
import { getCustomers } from "../../data/customerStore";
import { getOrders } from "../../services/storage/orderStorage";

export default function CustomerDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const customer = getCustomers().find(
    (item) => String(item.id) === String(id)
  );

  const customerOrders = customer
    ? getOrders().filter((order) => {
        const sameId =
          String(order.customerId || "") === String(customer.id);

        const sameEmail =
          order.customerEmail &&
          customer.email &&
          order.customerEmail.toLowerCase() === customer.email.toLowerCase();

        return sameId || sameEmail;
      })
    : [];

  const orderHistory = customerOrders.map((order) => ({
    id: order.id,
    orderId: order.orderNumber || order.id,
    date: order.purchaseDate || order.createdAt,
    amount: Number(order.total ?? order.subtotal ?? 0),
    status: order.orderStatus || "Pending",
    items:
      Array.isArray(order.items) && order.items.length > 0
        ? order.items
        : [{
            dressName: order.dressName || order.item || "Dress",
            category: order.category || "",
            color: order.color || "",
            size: order.size || "",
            quantity: order.quantity || 1,
            price: order.price || order.total || 0,
          }],
  }));

  const linkedOrderKeys = new Set(
    customerOrders.flatMap((order) =>
      [order.id, order.orderNumber]
        .filter(Boolean)
        .map(String)
    )
  );

  const legacyPurchases = (customer?.purchases || [])
    .filter((purchase) => {
      const key = String(purchase.orderId || purchase.id || "");
      return !key || !linkedOrderKeys.has(key);
    })
    .map((purchase) => ({
      id: purchase.id || purchase.orderId,
      orderId: purchase.orderId || purchase.id || "Previous Purchase",
      date: purchase.date,
      amount: Number(purchase.amount || 0),
      status: purchase.status || "Completed",
      items: [{
        dressName: purchase.item || "Dress",
        quantity: purchase.quantity || 1,
        category: purchase.category || "",
        color: purchase.color || "",
        size: purchase.size || "",
        price: Number(purchase.amount || 0),
      }],
    }));

  const purchaseHistory = [...orderHistory, ...legacyPurchases].sort(
    (a, b) => new Date(b.date || 0) - new Date(a.date || 0)
  );

  const displayedOrderCount = purchaseHistory.length || customer?.totalOrders || 0;

  const displayedTotalSpent = purchaseHistory.length
    ? purchaseHistory.reduce((sum, purchase) => sum + purchase.amount, 0)
    : Number(customer?.totalSpent || 0);

  const formatMoney = (amount) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(amount || 0);

  const formatDate = (date) =>
    date
      ? new Date(date).toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        })
      : "Not available";

  const statusStyle = {
    Active: "bg-emerald-100 text-emerald-700",
    Inactive: "bg-gray-100 text-gray-600",
    Blocked: "bg-rose-100 text-rose-700",
  };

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
    <main className="min-h-screen bg-[var(--background)] p-4 sm:p-6 lg:p-8">
      {/* Page Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Link
            to="/admin/customers"
            className="mb-3 inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--primary)]"
          >
            <ArrowLeft size={17} />
            Back to Customers
          </Link>

          <h1 className="text-2xl font-bold text-[var(--heading)]">
            Customer Details
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            View customer profile, purchase history and activity.
          </p>
        </div>

        <Link
          to={`/admin/customers/${customer.id}/edit`}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
        >
          <Pencil size={17} />
          Edit Customer
        </Link>
      </div>

      {/* Customer Profile */}
      <section className="mb-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[var(--light-beige)]">
            {customer.avatar ? (
              <img
                src={customer.avatar}
                alt={customer.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <UserRound size={36} className="text-[var(--primary)]" />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-bold text-[var(--heading)]">
                {customer.name}
              </h2>

              {customer.segment === "VIP" && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
                  <Crown size={13} />
                  VIP Member
                </span>
              )}

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  statusStyle[customer.status] || statusStyle.Inactive
                }`}
              >
                {customer.status}
              </span>
            </div>

            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Customer ID: {customer.id}
            </p>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Member since {formatDate(customer.joinDate)}
            </p>
          </div>
        </div>
      </section>

      {/* Summary Cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            label: "Total Orders",
            value: displayedOrderCount,
            icon: ShoppingBag,
          },
          {
            label: "Total Spent",
            value: formatMoney(displayedTotalSpent),
            icon: Crown,
          },
          {
            label: "Customer Segment",
            value: customer.segment || "Regular",
            icon: UserRound,
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--light-beige)] text-[var(--primary)]">
                <Icon size={19} />
              </div>
              <p className="text-sm text-[var(--text-secondary)]">
                {item.label}
              </p>
              <p className="mt-1 text-xl font-bold text-[var(--heading)]">
                {item.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Contact Information */}
      <section className="mb-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
        <h2 className="mb-5 text-lg font-bold text-[var(--heading)]">
          Contact Information
        </h2>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex items-start gap-3">
            <Mail size={19} className="mt-1 text-[var(--primary)]" />
            <div>
              <p className="text-xs text-[var(--text-secondary)]">Email</p>
              <p className="mt-1 break-all text-sm font-medium text-[var(--heading)]">
                {customer.email}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone size={19} className="mt-1 text-[var(--primary)]" />
            <div>
              <p className="text-xs text-[var(--text-secondary)]">Phone</p>
              <p className="mt-1 text-sm font-medium text-[var(--heading)]">
                {customer.phone || "Not provided"}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin size={19} className="mt-1 text-[var(--primary)]" />
            <div>
              <p className="text-xs text-[var(--text-secondary)]">Address</p>
              <p className="mt-1 text-sm font-medium text-[var(--heading)]">
                {customer.address || "Not provided"}
              </p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                {customer.city || ""}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CalendarDays size={19} className="mt-1 text-[var(--primary)]" />
            <div>
              <p className="text-xs text-[var(--text-secondary)]">Join Date</p>
              <p className="mt-1 text-sm font-medium text-[var(--heading)]">
                {formatDate(customer.joinDate)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Purchase History */}
      <section className="mb-6 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
        <div className="border-b border-[var(--border)] p-5 sm:p-6">
          <h2 className="text-lg font-bold text-[var(--heading)]">
            Purchase History
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Previous orders and purchases made by this customer.
          </p>
        </div>

        {purchaseHistory.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-[var(--sidebar)] text-xs text-[var(--text-secondary)]">
                <tr>
                  <th className="px-5 py-4 font-semibold">Order ID</th>
                  <th className="px-5 py-4 font-semibold">Item Details</th>
                  <th className="px-5 py-4 font-semibold">Quantity</th>
                  <th className="px-5 py-4 font-semibold">Date</th>
                  <th className="px-5 py-4 font-semibold">Amount</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {purchaseHistory.map((purchase) => (
                  <tr key={purchase.id}>
                    <td className="px-5 py-4 text-sm font-medium text-[var(--heading)]">
                      {purchase.orderId}
                    </td>
                    <td className="px-5 py-4 text-sm text-[var(--heading)]">
                      <div className="space-y-1">
                        {purchase.items.map((item, index) => (
                          <div key={`${purchase.id}-${index}`}>
                            <p className="font-semibold">
                              {item.dressName || item.name || "Dress"}
                            </p>
                            <p className="text-xs text-[var(--text-secondary)]">
                              {[item.category, item.color, item.size]
                                .filter(Boolean)
                                .join(" / ") || "Details not available"}
                            </p>
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm text-[var(--heading)]">
                      {purchase.items.reduce(
                        (sum, item) => sum + Number(item.quantity || 1),
                        0
                      )}
                    </td>
                    <td className="px-5 py-4 text-sm text-[var(--text-secondary)]">
                      {formatDate(purchase.date)}
                    </td>
                    <td className="px-5 py-4 text-sm font-semibold text-[var(--heading)]">
                      {formatMoney(purchase.amount)}
                    </td>
                    <td className="px-5 py-4 text-sm text-[var(--text-secondary)]">
                      {purchase.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="p-6 text-sm text-[var(--text-secondary)]">
            No purchase history available.
          </p>
        )}
      </section>

      {/* Activity Timeline */}
      <section className="mb-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
        <h2 className="mb-5 text-lg font-bold text-[var(--heading)]">
          Customer Activity Timeline
        </h2>

        {customer.activities?.length > 0 ? (
          <div className="space-y-5">
            {customer.activities.map((activity, index) => (
              <div key={`${activity.title}-${index}`} className="flex gap-3">
                <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--light-beige)] text-[var(--primary)]">
                  <Clock size={16} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--heading)]">
                    {activity.title}
                  </p>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {activity.description}
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {formatDate(activity.date)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-[var(--text-secondary)]">
            No activity recorded yet.
          </p>
        )}
      </section>

      {/* Customer Notes */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
        <div className="mb-3 flex items-center gap-2">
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

