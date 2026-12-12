import { ArrowRight, Crown } from "lucide-react";
import { topDresses } from "../../data/reportData";

export default function TopSellingDresses({ onViewAll }) {
  const max = topDresses[0].sales;
  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--shadow)] sm:p-5">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Crown size={19} className="text-[var(--primary)]" />
          <h2 className="font-bold text-[var(--heading)]">
            Top Selling Dresses
          </h2>
        </div>
        <button
          onClick={onViewAll}
          className="flex items-center gap-1 text-xs font-semibold text-[var(--primary)] hover:underline"
        >
          View All <ArrowRight size={14} />
        </button>
      </div>
      <div className="space-y-3">
        {topDresses.slice(0, 3).map((dress, index) => (
          <div
            key={dress.id}
            className="flex items-center gap-3 rounded-xl p-1.5 transition hover:bg-[var(--background)]"
          >
            <span className="w-4 text-sm font-bold text-[var(--text-secondary)]">
              {index + 1}
            </span>
            <div
              className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${dress.color} text-sm font-bold text-white shadow-sm`}
            >
              {dress.initials}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-1">
                <p className="truncate text-sm font-semibold text-[var(--heading)]">
                  {dress.name}
                </p>
                <span className="text-xs text-[var(--text-secondary)]">
                  {dress.sales} sales
                </span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--light-beige)]">
                <div
                  className="h-full rounded-full bg-[var(--primary)]"
                  style={{ width: `${(dress.sales / max) * 100}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
