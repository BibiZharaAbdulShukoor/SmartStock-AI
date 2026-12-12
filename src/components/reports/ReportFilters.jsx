import { Filter, RotateCcw } from "lucide-react";

const fieldClass =
  "min-w-0 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--heading)] outline-none focus:border-[var(--primary)]";

export default function ReportFilters({ filters, onChange, onReset }) {
  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--shadow)]">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-semibold text-[var(--heading)]">
          <Filter size={17} className="text-[var(--primary)]" /> Advanced
          Filters
        </div>
        <button
          onClick={onReset}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--primary)]"
        >
          <RotateCcw size={14} /> Reset
        </button>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <label className="grid gap-1.5 text-xs font-medium text-[var(--text-secondary)]">
          Report Type
          <select
            className={fieldClass}
            value={filters.type}
            onChange={(e) => onChange("type", e.target.value)}
          >
            <option>All Reports</option>
            <option>Sales</option>
            <option>Orders</option>
            <option>Rentals</option>
            <option>Customers</option>
            <option>Inventory</option>
          </select>
        </label>
        <label className="grid gap-1.5 text-xs font-medium text-[var(--text-secondary)]">
          Category
          <select
            className={fieldClass}
            value={filters.category}
            onChange={(e) => onChange("category", e.target.value)}
          >
            <option>All Categories</option>
            <option>Evening Dress</option>
            <option>Party Dress</option>
            <option>Bridal Dress</option>
            <option>Engagement Dress</option>
            <option>Prom Dress</option>
          </select>
        </label>
        <label className="grid gap-1.5 text-xs font-medium text-[var(--text-secondary)]">
          Payment Method
          <select
            className={fieldClass}
            value={filters.payment}
            onChange={(e) => onChange("payment", e.target.value)}
          >
            <option>All Methods</option>
            <option>Cash</option>
            <option>Credit Card</option>
            <option>Bank Transfer</option>
            <option>Online Payment</option>
          </select>
        </label>
        <label className="grid gap-1.5 text-xs font-medium text-[var(--text-secondary)]">
          Order Status
          <select
            className={fieldClass}
            value={filters.status}
            onChange={(e) => onChange("status", e.target.value)}
          >
            <option>All Statuses</option>
            <option>Pending</option>
            <option>Processing</option>
            <option>Delivered</option>
            <option>Cancelled</option>
          </select>
        </label>
        <label className="grid gap-1.5 text-xs font-medium text-[var(--text-secondary)]">
          Comparison
          <select
            className={fieldClass}
            value={filters.comparison}
            onChange={(e) => onChange("comparison", e.target.value)}
          >
            <option>Previous Period</option>
            <option>Previous Year</option>
            <option>No Comparison</option>
          </select>
        </label>
      </div>
    </section>
  );
}
