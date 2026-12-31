import { useCallback, useEffect, useState } from "react";
import {
  Activity,
  ShoppingBag,
  CalendarDays,
  Users,
  ClipboardList,
  Package,
} from "lucide-react";
import { getActivity } from "../../../services/staffService";

const icons = {
  order: ShoppingBag,
  rental: CalendarDays,
  customer: Users,
  task: ClipboardList,
  dress: Package,
};

function getActivityDate(item) {
  const value = item.timestamp || item.createdAt || item.date;
  if (!value) return null;

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function formatActivityTime(item) {
  const date = getActivityDate(item);

  if (date) {
    return date.toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    });
  }

  return item.time || "Time unavailable";
}

function getLatestActivities() {
  const activities = getActivity();

  if (!Array.isArray(activities)) return [];

  return activities
    .map((item, index) => ({ ...item, originalIndex: index }))
    .sort((a, b) => {
      const dateA = getActivityDate(a);
      const dateB = getActivityDate(b);

      if (dateA && dateB) return dateB - dateA;
      if (dateA) return -1;
      if (dateB) return 1;

      return a.originalIndex - b.originalIndex;
    })
    .slice(0, 5);
}

export default function MyActivity() {
  const [rows, setRows] = useState(getLatestActivities);

  const refreshActivities = useCallback(() => {
    setRows(getLatestActivities());
  }, []);

  useEffect(() => {
    window.addEventListener("smartstock-staff-updated", refreshActivities);

    return () => {
      window.removeEventListener(
        "smartstock-staff-updated",
        refreshActivities
      );
    };
  }, [refreshActivities]);

  return (
    <section className="card p-5">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Activity size={18} className="text-[var(--primary)]" />
          <h2 className="font-bold text-[var(--heading)]">My Activity</h2>
        </div>

        <span className="text-xs text-[var(--text-secondary)]">
          Recent activities
        </span>
      </div>

      {rows.length > 0 ? (
        <div className="space-y-4">
          {rows.map((item, index) => {
            const Icon = icons[item.type] || Activity;

            return (
              <div
                key={item.id || `${item.type}-${index}`}
                className="flex items-start gap-3"
              >
                <div className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--light-beige)] text-[var(--primary)]">
                  <Icon size={16} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm leading-5 text-[var(--heading)]">
                    {item.text || "Activity recorded"}
                  </p>

                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {formatActivityTime(item)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <div className="mb-3 grid size-11 place-items-center rounded-full bg-[var(--light-beige)] text-[var(--primary)]">
            <Activity size={20} />
          </div>

          <p className="text-sm font-medium text-[var(--heading)]">
            No activity yet
          </p>

          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Your recent activities will appear here.
          </p>
        </div>
      )}
    </section>
  );
}
