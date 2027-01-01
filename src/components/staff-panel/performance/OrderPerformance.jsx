import { PackageCheck, Clock3 } from "lucide-react";

export default function OrderPerformance({ metrics, orders }) {
  return (
    <section className="card p-5">
      <h2 className="font-bold text-[var(--heading)]">Order Performance</h2>
      <p className="mt-1 text-xs text-[var(--text-secondary)]">Orders assigned to your staff account</p>
      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-[var(--sidebar-bg)] p-4">
          <PackageCheck size={20} className="text-[var(--primary)]" />
          <p className="mt-2 text-2xl font-bold text-[var(--heading)]">{metrics.completedOrders}</p>
          <p className="text-xs text-[var(--text-secondary)]">Completed</p>
        </div>
        <div className="rounded-xl bg-[var(--sidebar-bg)] p-4">
          <Clock3 size={20} className="text-[#a18450]" />
          <p className="mt-2 text-2xl font-bold text-[var(--heading)]">{metrics.activeOrders}</p>
          <p className="text-xs text-[var(--text-secondary)]">In progress</p>
        </div>
      </div>
      {!orders.length && <p className="mt-3 text-sm text-[var(--text-secondary)]">No assigned orders in this period.</p>}
    </section>
  );
}
