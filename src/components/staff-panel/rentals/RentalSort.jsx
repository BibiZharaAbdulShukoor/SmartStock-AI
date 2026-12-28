import { ArrowDownUp } from "lucide-react";

const sortOptions = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "pickupDate", label: "Pickup Date" },
  { value: "returnDate", label: "Return Date" },
  { value: "highestAmount", label: "Highest Amount" },
  { value: "lowestAmount", label: "Lowest Amount" },
];

export default function RentalSort({ value = "newest", onChange }) {
  return (
    <label className="rental-sort-enter group flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-sm">
      <style>{`
        @keyframes rentalSortEnter {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .rental-sort-enter {
          animation: rentalSortEnter 0.45s ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .rental-sort-enter {
            animation: none;
          }
        }
      `}</style>

      <ArrowDownUp
        size={17}
        className="shrink-0 text-[var(--primary)] transition-transform duration-300 group-hover:rotate-180"
      />

      <span className="whitespace-nowrap text-sm text-[var(--text-secondary)]">
        Sort by
      </span>

      <select
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        aria-label="Sort rentals"
        className="min-w-0 flex-1 bg-transparent text-sm font-medium text-[var(--heading)] outline-none"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
