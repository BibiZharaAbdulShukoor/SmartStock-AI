import { ArrowUpRight, DollarSign } from "lucide-react";
const metrics = [
  { label: "Sales Revenue", value: "$68,750" },
  { label: "Rental Revenue", value: "$14,280" },
  { label: "Operating Costs", value: "$21,400" },
  { label: "Estimated Net Profit", value: "$61,630" },
];
export default function RevenueAnalysis() {
  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow)]">
      <div className="mb-4 flex items-center gap-2">
        <DollarSign size={19} className="text-[var(--primary)]" />
        <h2 className="font-bold text-[var(--heading)]">
          Revenue &amp; Profit Analysis
        </h2>
      </div>
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {metrics.map((m, i) => (
          <div key={m.label} className="rounded-xl bg-[var(--background)] p-3">
            <p className="text-xs text-[var(--text-secondary)]">{m.label}</p>
            <p className="mt-2 text-xl font-bold text-[var(--heading)]">
              {m.value}
            </p>
            {i === 3 && (
              <span className="mt-1 flex items-center gap-1 text-xs font-semibold text-[var(--primary)]">
                <ArrowUpRight size={13} /> 12.8%
              </span>
            )}
          </div>
        ))}
      </div>
      <p className="mt-3 text-[11px] text-[var(--text-secondary)]">
        Profit is illustrative until product cost and operating expenses are
        connected.
      </p>
    </section>
  );
}
