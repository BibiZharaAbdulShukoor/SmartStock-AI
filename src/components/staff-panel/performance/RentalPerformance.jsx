import { CalendarCheck, AlertTriangle, CheckCircle2 } from "lucide-react";

export default function RentalPerformance({ metrics, rentals }) {
  return (
    <section className="card p-5">
      <h2 className="font-bold text-[var(--heading)]">Rental Performance</h2>
      <p className="mt-1 text-xs text-[var(--text-secondary)]">
        Rentals assigned to your staff account
      </p>

      <div className="mt-5 space-y-3">
        <div className="flex items-center justify-between rounded-xl bg-[var(--sidebar-bg)] p-3">
          <span className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
            <CalendarCheck size={17} /> Active rentals
          </span>
          <strong className="text-[var(--heading)]">{metrics.activeRentals}</strong>
        </div>

        <div className="flex items-center justify-between rounded-xl bg-[var(--sidebar-bg)] p-3">
          <span className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
            <CheckCircle2 size={17} /> Returned
          </span>
          <strong className="text-[var(--heading)]">{metrics.completedRentals}</strong>
        </div>

        <div className="flex items-center justify-between rounded-xl bg-[var(--sidebar-bg)] p-3">
          <span className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
            <AlertTriangle size={17} /> Overdue
          </span>
          <strong className="text-[var(--heading)]">{metrics.overdueRentals}</strong>
        </div>
      </div>

      {!rentals.length && (
        <p className="mt-3 text-sm text-[var(--text-secondary)]">
          No assigned rentals in this period.
        </p>
      )}
    </section>
  );
}
