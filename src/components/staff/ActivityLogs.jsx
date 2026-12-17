import { Clock3, ShoppingBag, Package, UserRound, Pencil } from "lucide-react";

const activities = [
  {
    name: "Sara Ahmadzai",
    action: "created a new order",
    target: "Order #ORD-1042",
    time: "10 minutes ago",
    icon: ShoppingBag,
  },
  {
    name: "Zahra Mohammadi",
    action: "updated dress inventory",
    target: "Emerald Evening Gown",
    time: "35 minutes ago",
    icon: Package,
  },
  {
    name: "Fatima Karimi",
    action: "updated customer information",
    target: "Customer profile",
    time: "1 hour ago",
    icon: UserRound,
  },
  {
    name: "Roya Sultani",
    action: "edited a rental record",
    target: "Rental #RNT-203",
    time: "3 hours ago",
    icon: Pencil,
  },
];

export default function ActivityLogs() {
  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
      <h2 className="mb-5 flex items-center gap-2 font-serif text-xl font-bold text-[var(--heading)]">
        <Clock3 className="text-[var(--primary)]" />
        Staff Activity Logs
      </h2>

      <div className="space-y-4">
        {activities.map((activity, index) => {
          const Icon = activity.icon;

          return (
            <div
              key={index}
              className="flex gap-3 border-b border-[var(--border)] pb-4 last:border-0"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--light-beige)] text-[var(--primary)]">
                <Icon size={19} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm text-[var(--heading)]">
                  <b>{activity.name}</b> {activity.action}
                </p>

                <p className="mt-1 text-xs font-medium text-[var(--primary)]">
                  {activity.target}
                </p>

                <p className="mt-1 text-[11px] text-[var(--text-secondary)]">
                  {activity.time}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-3 rounded-lg bg-[var(--light-beige)] p-3 text-xs leading-5 text-[var(--text-secondary)]">
        These are sample activity records. Real activity logs should be
        generated and stored by the backend.
      </p>
    </section>
  );
}
