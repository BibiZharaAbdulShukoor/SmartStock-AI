import {
  ArrowRight,
  ShoppingCart,
  RotateCcw,
  UserRoundPlus,
  Package,
  CreditCard,
  Activity,
} from "lucide-react";
import { activities } from "../../data/reportData";

const icons = {
  order: ShoppingCart,
  rental: RotateCcw,
  customer: UserRoundPlus,
  stock: Package,
  payment: CreditCard,
};
export default function RecentActivities({ onViewAll }) {
  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--shadow)] sm:p-5">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Activity size={18} className="text-[var(--primary)]" />
          <h2 className="font-bold text-[var(--heading)]">Recent Activities</h2>
        </div>
        <button
          onClick={onViewAll}
          className="flex items-center gap-1 text-xs font-semibold text-[var(--primary)] hover:underline"
        >
          View All <ArrowRight size={14} />
        </button>
      </div>
      <div className="space-y-3">
        {activities.slice(0, 4).map((item) => {
          const Icon = icons[item.type] || Activity;
          return (
            <div key={item.id} className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--light-beige)] text-[var(--primary)]">
                <Icon size={17} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-[var(--heading)]">
                  {item.title}
                </p>
                <p className="truncate text-[11px] text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </div>
              <span className="shrink-0 text-[10px] text-[var(--text-secondary)]">
                {item.time}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
