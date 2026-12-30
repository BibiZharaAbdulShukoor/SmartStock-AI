import { Crown } from "lucide-react";

function CustomerAvatar({ customer }) {
  const initials = String(customer.name || "C")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(part => part[0])
    .join("")
    .toUpperCase();

  return (
    <div className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-full bg-[#e9ede5] font-semibold text-[#52664e]">
      {customer.avatar ? (
        <img
          src={customer.avatar}
          alt={customer.name || "Customer"}
          className="h-full w-full object-cover"
        />
      ) : (
        <span className="text-sm">{initials}</span>
      )}
    </div>
  );
}

export default function TopCustomers({
  customers = [],
  sortBy = "spending",
  onSortChange,
  onView,
  className = "",
}) {
  const sorted = [...customers]
    .sort((a, b) => {
      if (sortBy === "orders") {
        return Number(b.orders || b.totalOrders || 0) -
          Number(a.orders || a.totalOrders || 0);
      }

      return Number(b.spent || b.totalSpent || 0) -
        Number(a.spent || a.totalSpent || 0);
    })
    .slice(0, 5);

  return (
    <section className={`rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm ${className}`}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 font-bold text-[var(--heading)]">
            <Crown size={18} className="text-[#9b824d]" />
            Top Customers
          </h2>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Your most valuable customers
          </p>
        </div>

        <select
          value={sortBy}
          onChange={event => onSortChange?.(event.target.value)}
          className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--heading)]"
          aria-label="Sort top customers"
        >
          <option value="spending">Highest Spending</option>
          <option value="orders">Most Orders</option>
        </select>
      </div>

      {sorted.length > 0 ? (
        <div className="divide-y divide-[var(--border)]">
          {sorted.map((customer, index) => (
            <button
              type="button"
              key={customer.id || customer.email || index}
              onClick={() => onView?.(customer)}
              className="flex w-full items-center gap-3 rounded-xl py-3 text-left transition hover:bg-[#f7f7f2]"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#f6edda] text-xs font-bold text-[#98702d]">
                {index + 1}
              </span>

              <CustomerAvatar customer={customer} />

              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold text-[var(--heading)]">
                  {customer.name || "Unnamed customer"}
                </span>
                <span className="text-xs text-[var(--text-secondary)]">
                  {Number(customer.orders ?? customer.totalOrders ?? 0)} orders
                </span>
              </span>

              <span className="shrink-0 text-sm font-bold text-[#5f6f5c]">
                ${Number(customer.spent ?? customer.totalSpent ?? 0).toLocaleString()}
              </span>
            </button>
          ))}
        </div>
      ) : (
        <p className="py-8 text-center text-sm text-[var(--text-secondary)]">
          No customer records available.
        </p>
      )}
    </section>
  );
}
