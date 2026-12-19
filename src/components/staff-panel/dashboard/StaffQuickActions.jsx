import { Link } from "react-router-dom";
import { ClipboardPlus, ShoppingBag, CalendarCheck, Users } from "lucide-react";
const actions = [
  { to: "/staff/tasks", label: "Review Tasks", icon: ClipboardPlus },
  { to: "/staff/orders", label: "Update Orders", icon: ShoppingBag },
  { to: "/staff/rentals", label: "Manage Rentals", icon: CalendarCheck },
  { to: "/staff/customers", label: "View Customers", icon: Users },
];
export default function StaffQuickActions() {
  return (
    <section className="card p-5">
      <h2 className="mb-4 font-bold text-[var(--heading)]">Quick Actions</h2>
      <div className="grid grid-cols-2 gap-3">
        {actions.map(({ to, label, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            className="flex min-h-24 flex-col justify-between rounded-xl border border-[var(--border)] p-3 transition hover:border-[var(--primary)] hover:bg-[var(--light-beige)]"
          >
            <Icon size={20} className="text-[var(--primary)]" />
            <span className="text-xs font-semibold text-[var(--heading)]">
              {label}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
