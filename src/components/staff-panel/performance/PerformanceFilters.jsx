import { CalendarDays } from "lucide-react";

export default function PerformanceFilters({ range, onChange }) {
  return (
    <div className="card flex flex-wrap items-center justify-between gap-3 p-4">
      <div className="flex items-center gap-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#e9ede5] text-[#5f6f5c]">
          <CalendarDays size={18} />
        </span>
        <div>
          <h2 className="text-sm font-semibold text-[var(--heading)]">Performance period</h2>
          <p className="text-xs text-[var(--text-secondary)]">Filter your performance records</p>
        </div>
      </div>
      <select
        value={range}
        onChange={(event) => onChange(event.target.value)}
        className="min-w-[160px] rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--heading)] outline-none focus:border-[var(--primary)]"
      >
        <option value="30">Last 30 days</option>
        <option value="90">Last 3 months</option>
        <option value="180">Last 6 months</option>
        <option value="365">Last 12 months</option>
        <option value="all">All available time</option>
      </select>
    </div>
  );
}
