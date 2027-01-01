import { Activity, ClipboardCheck, PackageCheck, CalendarCheck } from "lucide-react";

const icons = {
  task: ClipboardCheck,
  order: PackageCheck,
  rental: CalendarCheck,
};

export default function PerformanceActivity({ activity }) {
  return (
    <section className="card p-5">
      <div className="mb-4 flex items-center gap-2">
        <Activity size={19} className="text-[var(--primary)]" />
        <div>
          <h2 className="font-bold text-[var(--heading)]">My Activity History</h2>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Recent actions recorded for your staff account
          </p>
        </div>
      </div>

      {!activity.length ? (
        <p className="py-8 text-center text-sm text-[var(--text-secondary)]">
          No attributed activity has been recorded yet.
        </p>
      ) : (
        <div className="space-y-4">
          {activity.slice(0, 12).map((item) => {
            const Icon = icons[item.type] || Activity;
            return (
              <div key={item.id} className="flex gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e9ede5] text-[#5f6f5c]">
                  <Icon size={17} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-[var(--heading)]">{item.text}</p>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {item.timestamp
                      ? new Date(item.timestamp).toLocaleString()
                      : "Date unavailable"}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
