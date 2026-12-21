import { AlertTriangle, PackageCheck } from "lucide-react";

export default function InventoryPerformance({ data = [] }) {
  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow)]">
      <div className="mb-4 flex items-center gap-2">
        <PackageCheck size={19} className="text-[var(--primary)]" />
        <h2 className="font-bold text-[var(--heading)]">
          Inventory Performance
        </h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {data.map((item, i) => (
          <div key={item.label}>
            <div className="mb-1 flex justify-between text-sm">
              <span className="text-[var(--heading)]">{item.label}</span>
              <strong className="text-[var(--heading)]">{item.count}</strong>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-[var(--light-beige)]">
              <div
                className="h-full rounded-full bg-[var(--primary)]"
                style={{ width: `${item.value}%`, opacity: 1 - i * 0.16 }}
              />
            </div>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              {item.value}% of total dresses
            </p>
          </div>
        ))}
      </div>
      <p className="mt-4 flex items-center gap-2 text-xs text-[var(--text-secondary)]">
        <AlertTriangle size={14} className="text-[var(--primary)]" />{" "}
        {data.find((x) => x.label === "Low Stock")?.count || 0}
        dresses are low on stock based on current inventory.
      </p>
    </section>
  );
}
