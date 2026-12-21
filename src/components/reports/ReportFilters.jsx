import { Filter, RotateCcw } from "lucide-react";

const fieldClass =
  "min-w-0 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--heading)] outline-none focus:border-[var(--primary)]";

export default function ReportFilters({ filters, onChange, onReset }) {
  const fields = [
    {
      key: "type",
      label: "Report Type",
      options: [
        "All Reports",
        "Sales",
        "Orders",
        "Rentals",
        "Customers",
        "Inventory",
      ],
    },
    {
      key: "category",
      label: "Category",
      options: [
        "All Categories",
        "Evening Dress",
        "Party Dress",
        "Bridal Dress",
        "Engagement Dress",
        "Prom Dress",
      ],
    },
    {
      key: "payment",
      label: "Payment Method",
      options: [
        "All Methods",
        "Cash",
        "Card",
        "Credit Card",
        "Bank Transfer",
        "Online Payment",
      ],
    },
    {
      key: "status",
      label: "Order Status",
      options: [
        "All Statuses",
        "Pending",
        "Processing",
        "Delivered",
        "Cancelled",
        "Completed",
        "Returned",
      ],
    },
    {
      key: "comparison",
      label: "Comparison",
      options: ["Previous Period", "Previous Year", "No Comparison"],
    },
  ];
  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--shadow)]">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-semibold text-[var(--heading)]">
          <Filter size={17} className="text-[var(--primary)]" /> Advanced
          Filters
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--primary)]"
        >
          <RotateCcw size={14} /> Reset
        </button>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
        {fields.map(({ key, label, options }) => (
          <label
            key={key}
            className="grid gap-1.5 text-xs font-medium text-[var(--text-secondary)]"
          >
            {label}
            <select
              className={fieldClass}
              value={filters[key]}
              onChange={(e) => onChange(key, e.target.value)}
            >
              {options.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
    </section>
  );
}
