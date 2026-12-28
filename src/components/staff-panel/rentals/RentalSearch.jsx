import { Search } from "lucide-react";

export default function RentalSearch({ value = "", onChange }) {
  return (
    <div className="rental-search-enter relative w-full">
      <style>{`
        @keyframes rentalSearchEnter {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .rental-search-enter {
          animation: rentalSearchEnter 0.45s ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .rental-search-enter {
            animation: none;
          }
        }
      `}</style>

      <Search
        size={18}
        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] transition-transform duration-300 peer-focus:scale-110 peer-focus:text-[var(--primary)]"
      />

      <input
        type="search"
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        placeholder="Search by Rental ID, customer, dress or phone..."
        aria-label="Search rentals"
        className="peer w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] py-3 pl-11 pr-4 text-sm text-[var(--heading)] outline-none transition-all duration-300 placeholder:text-[var(--text-secondary)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/10"
      />
    </div>
  );
}
