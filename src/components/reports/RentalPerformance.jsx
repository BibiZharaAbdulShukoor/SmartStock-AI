import { CalendarCheck, Clock3, Shirt } from "lucide-react";
const icons = {
  "Total Rentals": CalendarCheck,
  "Rental Revenue": Shirt,
  "Returned Rentals": Clock3,
};
export default function RentalPerformance({ metrics = [] }) {
  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow)]">
      <div className="mb-4 flex items-center gap-2">
        <CalendarCheck size={19} className="text-[var(--primary)]" />
        <h2 className="font-bold text-[var(--heading)]">Rental Performance</h2>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {metrics.map(({ label, value }) => {
          const Icon = icons[label] || CalendarCheck;
          return (
            <div
              key={label}
              className="flex items-center gap-3 rounded-xl bg-[var(--background)] p-3"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--light-beige)] text-[var(--primary)]">
                <Icon size={19} />
              </span>
              <div>
                <p className="text-xs text-[var(--text-secondary)]">{label}</p>
                <p className="text-lg font-bold text-[var(--heading)]">
                  {value}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
