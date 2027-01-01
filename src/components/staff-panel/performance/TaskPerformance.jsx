import {
  CheckCircle2,
  Clock3,
  CircleDashed,
} from "lucide-react";

export default function TaskPerformance({ tasks, metrics }) {
  const total = metrics.completedTasks + metrics.pendingTasks;

  return (
    <section className="card p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-bold text-[var(--heading)]">Task Performance</h2>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">Your assigned and personally created tasks</p>
        </div>
        <span className="text-xl font-bold text-[var(--primary)]">{metrics.taskRate}%</span>
      </div>

      <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-[var(--sidebar-bg)]">
        <div
          className="h-full rounded-full bg-[var(--primary)] transition-all"
          style={{ width: `${metrics.taskRate}%` }}
        />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-[var(--sidebar-bg)] p-3">
          <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
            <CheckCircle2 size={16} /> Completed
          </div>
          <p className="mt-1 text-xl font-bold text-[var(--heading)]">{metrics.completedTasks}</p>
        </div>
        <div className="rounded-xl bg-[var(--sidebar-bg)] p-3">
          <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
            <Clock3 size={16} /> Remaining
          </div>
          <p className="mt-1 text-xl font-bold text-[var(--heading)]">{metrics.pendingTasks}</p>
        </div>
      </div>

      <p className="mt-3 flex items-center gap-2 text-xs text-[var(--text-secondary)]">
        <CircleDashed size={14} /> {total} tasks included in this period
      </p>

      {!tasks.length && (
        <p className="mt-3 text-sm text-[var(--text-secondary)]">No attributable task records in this period.</p>
      )}
    </section>
  );
}
