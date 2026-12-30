import { X, Pencil, UserRound, Mail, Phone, MapPin } from "lucide-react";
import CustomerPreferences from "./CustomerPreferences";
import CustomerOrderHistory from "./CustomerOrderHistory";
import CustomerRentalHistory from "./CustomerRentalHistory";
import CustomerActivityHistory from "./CustomerActivityHistory";

export default function CustomerDetailsDrawer({
  customer,
  orders = [],
  rentals = [],
  activities = [],
  onClose,
  onEdit,
}) {
  if (!customer) return null;

  const preferences = {
    colors: customer.colors || [],
    sizes: customer.sizes || [],
    categories: customer.categories || [],
    styles: customer.styles || customer.style || [],
    specialRequirements: customer.specialRequirements || "",
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40">
      <button
        type="button"
        aria-label="Close customer details"
        onClick={onClose}
        className="absolute inset-0 cursor-default"
      />

      <aside className="relative z-10 h-full w-full max-w-xl overflow-y-auto bg-[var(--surface)] shadow-2xl">
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface)] p-5">
          <div>
            <h2 className="text-lg font-bold text-[var(--heading)]">Customer Details</h2>
            <p className="text-xs text-[var(--text-secondary)]">{customer.id}</p>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => onEdit?.(customer)}
              className="flex items-center gap-2 rounded-lg bg-[#e9ede5] px-3 py-2 text-sm font-medium text-[#3f5345]"
            >
              <Pencil size={15} /> Edit
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[var(--border)] p-2"
              aria-label="Close"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="space-y-5 p-5">
          <section className="rounded-2xl border border-[var(--border)] p-5 text-center">
            <div className="mx-auto mb-3 grid size-24 place-items-center overflow-hidden rounded-full border-4 border-[#e9ede5] bg-[#e9ede5] text-[#5f6f5c] shadow-sm">
              {customer.avatar ? (
                <img
                  src={customer.avatar}
                  alt={`${customer.name || "Customer"} profile`}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="text-2xl font-bold">
                  {(customer.name || "C")
                    .split(" ")
                    .map((part) => part[0])
                    .slice(0, 2)
                    .join("")
                    .toUpperCase()}
                </span>
              )}
            </div>
            <h3 className="text-lg font-bold">{customer.name}</h3>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {customer.segment || customer.type || "Regular"} Customer
            </p>
          </section>

          <section className="space-y-3 rounded-2xl border border-[var(--border)] p-4">
            <h3 className="font-semibold">Contact Information</h3>
            <p className="flex items-center gap-3 text-sm"><Mail size={16} /> {customer.email || "Not provided"}</p>
            <p className="flex items-center gap-3 text-sm"><Phone size={16} /> {customer.phone || "Not provided"}</p>
            <p className="flex items-center gap-3 text-sm"><MapPin size={16} /> {customer.address || "Not provided"}</p>
          </section>

          <section className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-[var(--border)] p-4">
              <p className="text-xs text-[var(--text-secondary)]">Total Orders</p>
              <p className="mt-1 text-xl font-bold">{orders.length || customer.totalOrders || 0}</p>
            </div>
            <div className="rounded-xl border border-[var(--border)] p-4">
              <p className="text-xs text-[var(--text-secondary)]">Total Spending</p>
              <p className="mt-1 text-xl font-bold">${Number(customer.spent ?? customer.totalSpent ?? 0).toLocaleString()}</p>
            </div>
          </section>

          <CustomerPreferences preferences={preferences} readOnly />
          <CustomerOrderHistory orders={orders} />
          <CustomerRentalHistory rentals={rentals} />
          <CustomerActivityHistory activities={activities} />
        </div>
      </aside>
    </div>
  );
}
