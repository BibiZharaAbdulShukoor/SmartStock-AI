import { CalendarDays, ClipboardList, AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";

const actions = [
  {
    label: "View Calendar",
    description: "Check upcoming rentals",
    icon: CalendarDays,
    to: "/staff/rentals/calendar",
  },
  {
    label: "All Rentals",
    description: "Review assigned rentals",
    icon: ClipboardList,
    to: "/staff/rentals",
  },
  {
    label: "Overdue Rentals",
    description: "Review overdue items",
    icon: AlertTriangle,
    to: "/staff/rentals?status=Overdue",
  },
];

export default function RentalQuickActions() {
  return (
    <section className="rental-quick-actions-enter rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <style>{`
        @keyframes rentalQuickActionsEnter {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .rental-quick-actions-enter {
          animation: rentalQuickActionsEnter 0.55s ease-out both;
        }

        .rental-quick-action {
          transition:
            background-color 0.2s ease,
            border-color 0.2s ease,
            transform 0.2s ease,
            box-shadow 0.2s ease;
        }

        .rental-quick-action:hover {
          transform: translateX(3px);
          border-color: var(--primary);
          box-shadow: 0 4px 12px rgba(40, 55, 42, 0.06);
        }

        @media (prefers-reduced-motion: reduce) {
          .rental-quick-actions-enter,
          .rental-quick-action {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <h2 className="mb-4 font-semibold text-[var(--heading)]">
        Quick Actions
      </h2>

      <div className="space-y-3">
        {actions.map(({ label, description, icon: Icon, to }, index) => (
          <Link
            key={label}
            to={to}
            className="rental-quick-action flex items-center gap-3 rounded-xl border border-[var(--border)] p-3 hover:bg-[var(--light-beige)]"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <span className="rounded-lg bg-[var(--light-beige)] p-2 text-[var(--primary)] transition-transform duration-200 group-hover:scale-105">
              <Icon size={19} />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-medium text-[var(--heading)]">
                {label}
              </span>
              <span className="block text-xs text-[var(--text-secondary)]">
                {description}
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
