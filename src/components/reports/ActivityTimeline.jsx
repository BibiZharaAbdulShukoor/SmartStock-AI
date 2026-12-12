import {
  Activity,
  ShoppingCart,
  RotateCcw,
  UserRoundPlus,
  Package,
  CreditCard,
} from "lucide-react";

import { activities as defaultActivities } from "../../data/reportData";

const icons = {
  order: ShoppingCart,
  rental: RotateCcw,
  customer: UserRoundPlus,
  stock: Package,
  payment: CreditCard,
};

export default function ActivityTimeline({
  activities: activityList = defaultActivities,
}) {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow)]">
      <h2 className="mb-5 flex items-center gap-2 font-bold text-[var(--heading)]">
        <Activity size={19} className="text-[var(--primary)]" />
        Activity Timeline
      </h2>

      <div className="space-y-5">
        {activityList.map((item, index) => {
          const Icon = icons[item.type] || Activity;

          return (
            <div key={item.id} className="relative flex gap-3">
              <div className="relative">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--light-beige)] text-[var(--primary)]">
                  <Icon size={16} />
                </span>

                {index !== activityList.length - 1 && (
                  <span className="absolute left-1/2 top-9 h-8 w-px -translate-x-1/2 bg-[var(--border)]" />
                )}
              </div>

              <div className="min-w-0 flex-1 border-b border-[var(--border)] pb-4">
                <div className="flex flex-wrap justify-between gap-2">
                  <p className="text-sm font-semibold text-[var(--heading)]">
                    {item.title}
                  </p>

                  <time className="text-xs text-[var(--text-secondary)]">
                    {item.time}
                  </time>
                </div>

                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  {item.description}
                </p>

                <p className="mt-1 text-[11px] text-[var(--text-secondary)]">
                  By {item.actor}
                </p>
              </div>
            </div>
          );
        })}

        {activityList.length === 0 && (
          <p className="py-8 text-center text-sm text-[var(--text-secondary)]">
            No activities match your search.
          </p>
        )}
      </div>
    </div>
  );
}
