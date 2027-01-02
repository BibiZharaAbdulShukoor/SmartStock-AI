import {
  Zap,
  ArrowRight,
  ShoppingBag,
  CalendarDays,
  Users,
  ClipboardList,
  Activity,
} from "lucide-react";
import { Link } from "react-router-dom";

const activityRoutes = {
  order: "/admin/orders",
  rental: "/admin/rentals",
  customer: "/admin/customers",
  task: "/admin/staff",
};

const activityIcons = {
  order: ShoppingBag,
  rental: CalendarDays,
  customer: Users,
  task: ClipboardList,
};

function getActivityDate(activity) {
  return activity.timestamp || activity.createdAt || activity.date || "";
}

function formatActivityTime(value) {
  if (!value) return "Time unavailable";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Invalid date";

  return date.toLocaleString("en-GB", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });
}

function formatRelativeTime(value) {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  const diff = Math.max(0, Date.now() - date.getTime());
  const minutes = Math.floor(diff / 60000);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} min ago`;

  const hours = Math.floor(minutes / 60);

  if (hours < 24) return `${hours} hr ago`;

  const days = Math.floor(hours / 24);

  if (days < 7) return `${days} days ago`;

  return date.toLocaleDateString();
}

function RecentActivity({ activities = [] }) {
  const validActivities = (Array.isArray(activities) ? activities : [])
    .filter((activity) => {
      const date = getActivityDate(activity);

      return (
        activity?.id &&
        (activity?.title || activity?.text) &&
        date &&
        !Number.isNaN(new Date(date).getTime())
      );
    })
    .sort(
      (a, b) =>
        new Date(getActivityDate(b)).getTime() -
        new Date(getActivityDate(a)).getTime(),
    )
    .slice(0, 5);

  return (
    <div
      className="h-full rounded-2xl border p-5 shadow-sm transition-colors duration-300"
      style={{
        backgroundColor: "var(--surface)",
        borderColor: "var(--border)",
        boxShadow: "var(--shadow)",
      }}
    >
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Zap
            size={22}
            fill="var(--primary)"
            style={{ color: "var(--primary)" }}
          />

          <h2 className="text-lg font-bold" style={{ color: "var(--heading)" }}>
            Recent Activity
          </h2>
        </div>

        <Link
          to="/admin/reports/activities"
          className="flex items-center gap-1 text-sm font-semibold transition-colors hover:opacity-75"
          style={{ color: "var(--primary)" }}
        >
          View All
          <ArrowRight size={16} />
        </Link>
      </div>

      {validActivities.length === 0 ? (
        <div className="flex min-h-32 items-center justify-center">
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            No recent activity available.
          </p>
        </div>
      ) : (
        <div className="relative">
          <div
            className="absolute bottom-3 left-[5px] top-2 w-[2px]"
            style={{ backgroundColor: "var(--soft-gold)" }}
          />

          <div className="space-y-6">
            {validActivities.map((activity, index) => {
              const Icon = activityIcons[activity.type] || Activity;

              const title = activity.title || activity.text;

              const actor =
                activity.actor || activity.actorName || "Unknown Staff";

              const date = getActivityDate(activity);

              const content = (
                <>
                  <div
                    className="relative z-10 mt-1.5 flex h-3 w-3 shrink-0 items-center justify-center rounded-full border-2"
                    style={{
                      backgroundColor:
                        index === 0 ? "var(--primary)" : "var(--champagne)",
                      borderColor: "var(--surface)",
                    }}
                  />

                  <div className="flex min-w-0 flex-1 items-start justify-between gap-3">
                    <div className="flex min-w-0 items-start gap-2">
                      <Icon
                        size={16}
                        className="mt-1 shrink-0"
                        style={{ color: "var(--primary)" }}
                      />

                      <div className="min-w-0">
                        <p
                          className="text-sm font-medium leading-6"
                          style={{ color: "var(--heading)" }}
                        >
                          {title}
                        </p>

                        <p
                          className="mt-1 text-xs"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          By {actor}
                        </p>

                        <p
                          className="mt-1 text-[11px]"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {formatActivityTime(date)}
                        </p>
                      </div>
                    </div>

                    <span
                      className="mt-1 whitespace-nowrap text-xs"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {formatRelativeTime(date)}
                    </span>
                  </div>
                </>
              );

              const route = activityRoutes[activity.type];

              return route ? (
                <Link
                  key={activity.id}
                  to={route}
                  className="relative flex gap-4 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                >
                  {content}
                </Link>
              ) : (
                <div key={activity.id} className="relative flex gap-4">
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default RecentActivity;
