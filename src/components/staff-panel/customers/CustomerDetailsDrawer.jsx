import {
  X,
  Pencil,
  UserRound,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  ShoppingBag,
  Clock,
  Crown,
  FileText,
} from "lucide-react";

import CustomerOrderHistory from "./CustomerOrderHistory";
import CustomerRentalHistory from "./CustomerRentalHistory";
import CustomerActivityHistory from "./CustomerActivityHistory";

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
  const value = String(status || "")
    .trim()
    .toLowerCase();

  if (["active", "completed", "paid", "delivered"].includes(value)) {
    return "bg-green-100 text-green-700";
  }

  if (["pending", "processing", "partial"].includes(value)) {
    return "bg-amber-100 text-amber-700";
  }

  if (["inactive", "blocked", "cancelled", "failed"].includes(value)) {
    return "bg-rose-100 text-rose-700";
  }

  return "bg-gray-100 text-gray-600";
};

export default function CustomerDetailsDrawer({
  customer,
  orders = [],
  rentals = [],
  activities = [],
  onClose,
  onEdit,
}) {
  if (!customer) return null;

  const totalOrders =
    orders.length > 0 ? orders.length : Number(customer.totalOrders || 0);

  const totalSpent = Number(customer.spent ?? customer.totalSpent ?? 0);

  const customerSince = customer.createdAt || customer.joinDate || null;

  const location =
    [customer.city, customer.address].filter(Boolean).join(", ") || "—";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/40 p-4">
      {/* Background */}
      <button
        type="button"
        aria-label="Close customer details"
        onClick={onClose}
        className="absolute inset-0 cursor-default"
      />

      {/* Drawer */}
      <aside className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--background)] shadow-2xl">
        {/* HEADER */}
        <div className="sticky top-0 z-20 flex shrink-0 items-center justify-between border-b border-[var(--border)] bg-[var(--surface)] px-5 py-4 sm:px-6">
          <div>
            <h2 className="text-lg font-bold text-[var(--heading)]">
              Customer Details
            </h2>

            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Customer ID: {customer.id}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onEdit?.(customer)}
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
            >
              <Pencil size={15} />
              Edit
            </button>

            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2 text-[var(--text-secondary)] transition hover:bg-[var(--background)] hover:text-[var(--heading)]"
              aria-label="Close"
            >
              <X size={19} />
            </button>
          </div>
        </div>

        {/* CONTENT */}
        <div className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-6">
          {/* CUSTOMER PROFILE */}
          <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
            <div className="flex flex-wrap items-center gap-5">
              <div className="flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[var(--light-beige)]">
                {customer.avatar ? (
                  <img
                    src={customer.avatar}
                    alt={customer.name || "Customer"}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <UserRound size={42} className="text-[var(--primary)]" />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-xl font-bold text-[var(--heading)]">
                    {customer.name || "Unnamed Customer"}
                  </h3>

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
          <section className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-sm text-[var(--text-secondary)]">
                  Total Orders
                </p>

                <ShoppingBag size={19} className="text-[var(--primary)]" />
              </div>

              <h3 className="mt-3 text-2xl font-bold text-[var(--heading)]">
                {totalOrders}
              </h3>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-sm text-[var(--text-secondary)]">
                  Total Spent
                </p>

                <Crown size={19} className="text-[var(--primary)]" />
              </div>

              <h3 className="mt-3 text-xl font-bold text-[var(--heading)]">
                {formatCurrency(totalSpent)}
              </h3>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm sm:col-span-2">
              <div className="flex items-center justify-between">
                <p className="text-sm text-[var(--text-secondary)]">
                  Customer Since
                </p>

                <CalendarDays size={19} className="text-[var(--primary)]" />
              </div>

              <h3 className="mt-3 text-lg font-bold text-[var(--heading)]">
                {formatDate(customerSince)}
              </h3>
            </div>
          </section>

          {/* CONTACT INFORMATION */}
          <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
            <div className="mb-5 flex items-center gap-2">
              <UserRound size={19} className="text-[var(--primary)]" />

              <h3 className="text-lg font-bold text-[var(--heading)]">
                Contact Information
              </h3>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <Mail
                  size={19}
                  className="mt-1 shrink-0 text-[var(--primary)]"
                />

                <div className="min-w-0">
                  <p className="text-xs text-[var(--text-secondary)]">
                    Email Address
                  </p>

                  <p className="mt-1 break-all text-sm font-medium text-[var(--heading)]">
                    {customer.email || "—"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone
                  size={19}
                  className="mt-1 shrink-0 text-[var(--primary)]"
                />

                <div>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Phone Number
                  </p>

                  <p className="mt-1 text-sm font-medium text-[var(--heading)]">
                    {customer.phone || "—"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:col-span-2">
                <MapPin
                  size={19}
                  className="mt-1 shrink-0 text-[var(--primary)]"
                />

                <div>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Location
                  </p>

                  <p className="mt-1 text-sm font-medium text-[var(--heading)]">
                    {location}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* PURCHASE HISTORY */}
          <section className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
            <div className="flex items-center gap-2 border-b border-[var(--border)] p-5">
              <ShoppingBag size={19} className="text-[var(--primary)]" />

              <div>
                <h3 className="text-lg font-bold text-[var(--heading)]">
                  Purchase History
                </h3>

                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Customer order records
                </p>
              </div>
            </div>

            <div className="p-4">
              <CustomerOrderHistory orders={orders} />
            </div>
          </section>

          {/* RENTAL HISTORY */}
          <section className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
            <div className="flex items-center gap-2 border-b border-[var(--border)] p-5">
              <CalendarDays size={19} className="text-[var(--primary)]" />

              <div>
                <h3 className="text-lg font-bold text-[var(--heading)]">
                  Rental History
                </h3>

                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Customer rental records
                </p>
              </div>
            </div>

            <div className="p-4">
              <CustomerRentalHistory rentals={rentals} />
            </div>
          </section>

          {/* ACTIVITY TIMELINE */}
          <section className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
            <div className="mb-5 flex items-center gap-2">
              <Clock size={19} className="text-[var(--primary)]" />

              <h3 className="text-lg font-bold text-[var(--heading)]">
                Activity Timeline
              </h3>
            </div>

            <CustomerActivityHistory activities={activities} />
          </section>

          {/* CUSTOMER NOTES */}
          <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <FileText size={19} className="text-[var(--primary)]" />

              <h3 className="text-lg font-bold text-[var(--heading)]">
                Customer Notes
              </h3>
            </div>

            <p className="whitespace-pre-wrap text-sm leading-7 text-[var(--text-secondary)]">
              {customer.notes || "No notes available for this customer."}
            </p>
          </section>
        </div>
      </aside>
    </div>
  );
}
