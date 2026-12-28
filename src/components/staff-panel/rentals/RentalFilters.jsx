import { Filter, RotateCcw } from "lucide-react";

const statusOptions = [
  "All Statuses", "Pending", "Confirmed", "Preparing",
  "Ready for Pickup", "Active", "Returned", "Overdue", "Cancelled",
];

const dateOptions = [
  "All Dates", "Today", "Yesterday", "Last 7 Days",
  "Last 30 Days", "This Month", "Custom Range",
];

export default function RentalFilters({
  status = "All Statuses",
  dateRange = "All Dates",
  onStatusChange,
  onDateRangeChange,
  onApply,
  onReset,
}) {
  return (
    <section className="rental-filters-enter flex flex-col gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-shadow duration-300 hover:shadow-md sm:flex-row sm:flex-wrap sm:items-end">
      <style>{`
        @keyframes rentalFiltersEnter {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .rental-filters-enter {
          animation: rentalFiltersEnter 0.5s ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .rental-filters-enter {
            animation: none;
          }
        }
      `}</style>

      <label className="flex min-w-0 flex-1 flex-col gap-2 text-sm text-[var(--text-secondary)]">
        Status
        <select
          value={status}
          onChange={(event) => onStatusChange?.(event.target.value)}
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--heading)] outline-none transition-all duration-200 focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/10"
        >
          {statusOptions.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      </label>

      <label className="flex min-w-0 flex-1 flex-col gap-2 text-sm text-[var(--text-secondary)]">
        Date Range
        <select
          value={dateRange}
          onChange={(event) => onDateRangeChange?.(event.target.value)}
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--heading)] outline-none transition-all duration-200 focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/10"
        >
          {dateOptions.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      </label>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onApply}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--primary)] px-4 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--hover)] hover:shadow-md active:translate-y-0"
        >
          <Filter size={16} className="transition-transform duration-300 group-hover:rotate-12" />
          Filter
        </button>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--heading)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--light-beige)] hover:shadow-sm active:translate-y-0"
        >
          <RotateCcw size={16} className="transition-transform duration-300 hover:-rotate-45" />
          Reset
        </button>
      </div>
    </section>
  );
}
