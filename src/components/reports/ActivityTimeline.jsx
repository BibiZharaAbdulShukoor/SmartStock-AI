import {
  Activity,
  ShoppingCart,
  RotateCcw,
  UserRoundPlus,
  Package,
  CreditCard,
  ClipboardList,
} from "lucide-react";

import { activities as defaultActivities } from "../../data/reportData";

// =====================================
// ACTIVITY ICONS
// =====================================

const icons = {
  order: ShoppingCart,
  rental: RotateCcw,
  customer: UserRoundPlus,
  stock: Package,
  payment: CreditCard,
  task: ClipboardList,
  info: Activity,
};

// =====================================
// FORMAT DATE AND TIME
// =====================================

function formatActivityDate(timestamp) {
  if (!timestamp) {
    return "Date unavailable";
  }

  const date = new Date(timestamp);

  if (Number.isNaN(date.getTime())) {
    return "Date unavailable";
  }

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(date);
}

// =====================================
// ACTIVITY TIMELINE
// =====================================

export default function ActivityTimeline({
  activities: activityList = defaultActivities,
}) {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow)]">
      {/* Header */}

      <h2 className="mb-5 flex items-center gap-2 font-bold text-[var(--heading)]">
        <Activity size={19} className="text-[var(--primary)]" />
        Activity Timeline
      </h2>

      {/* Activities */}

      <div className="space-y-5">
        {activityList.map((item, index) => {
          const Icon = icons[item.type] || Activity;

          const activityDate = item.timestamp || item.createdAt;

          const staffName = item.actor || item.actorName || "Unknown User";

          return (
            <div
              key={item.id || `${item.title}-${index}`}
              className="relative flex gap-3"
            >
              {/* Icon */}

              <div className="relative shrink-0">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--light-beige)] text-[var(--primary)]">
                  <Icon size={16} />
                </span>

                {index !== activityList.length - 1 && (
                  <span className="absolute left-1/2 top-9 h-8 w-px -translate-x-1/2 bg-[var(--border)]" />
                )}
              </div>

              {/* Activity Details */}

              <div className="min-w-0 flex-1 border-b border-[var(--border)] pb-4">
                {/* Title and Exact Date */}

                <div className="flex flex-wrap justify-between gap-2">
                  <p className="text-sm font-semibold text-[var(--heading)]">
                    {item.title || item.text || "Activity"}
                  </p>

                  <time
                    dateTime={activityDate || undefined}
                    title={activityDate || ""}
                    className="shrink-0 text-xs text-[var(--text-secondary)]"
                  >
                    {formatActivityDate(activityDate)}
                  </time>
                </div>

                {/* Description */}

                {item.description && (
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                )}

                {/* Staff Name */}

                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <span className="text-[11px] text-[var(--text-secondary)]">
                    Performed by:
                  </span>

                  <span className="text-xs font-semibold text-[var(--primary)]">
                    {staffName}
                  </span>

                  {item.actorRole && (
                    <span className="rounded-md bg-[var(--light-beige)] px-2 py-0.5 text-[10px] text-[var(--text-secondary)]">
                      {item.actorRole}
                    </span>
                  )}
                </div>

                {/* Staff Email */}

                {item.actorEmail && (
                  <p className="mt-1 text-[11px] text-[var(--text-secondary)]">
                    {item.actorEmail}
                  </p>
                )}
              </div>
            </div>
          );
        })}

        {/* Empty State */}

        {activityList.length === 0 && (
          <p className="py-8 text-center text-sm text-[var(--text-secondary)]">
            No activities match your search.
          </p>
        )}
      </div>
    </div>
  );
}
