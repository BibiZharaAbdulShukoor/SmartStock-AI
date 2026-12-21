import { DollarSign } from "lucide-react";
export default function RevenueAnalysis({ metrics = [] }) {
  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow)]">
      <div className="mb-4 flex items-center gap-2">
        <DollarSign size={19} className="text-[var(--primary)]" />
        <h2 className="font-bold text-[var(--heading)]">Revenue Analysis</h2>
      </div>
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {metrics.map((m) => (
          <div key={m.label} className="rounded-xl bg-[var(--background)] p-3">
            <p className="text-xs text-[var(--text-secondary)]">{m.label}</p>
            <p className="mt-2 text-xl font-bold text-[var(--heading)]">
              {m.value}
            </p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[11px] text-[var(--text-secondary)]">
        Calculated from order and rental records. Costs are not tracked in the
        current system.
      </p>
    </section>
  );
}
