import { ArrowRight, Crown } from "lucide-react";
export default function TopSellingDresses({
  onViewAll,
  category = "All Categories",
  data = [],
}) {
  const dresses = (
    category === "All Categories"
      ? data
      : data.filter((d) => d.category === category)
  ).slice(0, 3);
  const max = Math.max(1, ...dresses.map((d) => d.sales));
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
          className="flex items-center gap-1 text-xs font-semibold text-[var(--primary)]"
        >
          View All <ArrowRight size={14} />
        </button>
      </div>
      {dresses.length ? (
        <div className="space-y-3">
          {dresses.map((d, i) => (
            <div
              key={d.id}
              className="flex items-center gap-3 rounded-xl p-1.5"
            >
              <span className="w-4 text-sm font-bold text-[var(--text-secondary)]">
                {i + 1}
              </span>
              <div
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${d.color || "from-emerald-700 to-green-950"} text-sm font-bold text-white`}
              >
                {d.initials || d.name.slice(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex justify-between gap-2">
                  <p className="truncate text-sm font-semibold text-[var(--heading)]">
                    {d.name}
                  </p>
                  <span className="text-xs text-[var(--text-secondary)]">
                    {d.sales} units
                  </span>
                </div>
                <div className="mt-2 h-1.5 rounded-full bg-[var(--light-beige)]">
                  <div
                    className="h-full rounded-full bg-[var(--primary)]"
                    style={{ width: `${(d.sales / max) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="py-8 text-center text-sm text-[var(--text-secondary)]">
          No sold dresses found in the order records.
        </p>
      )}
    </section>
  );
}
