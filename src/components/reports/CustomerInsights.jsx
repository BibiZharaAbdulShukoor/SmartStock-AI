import { HeartHandshake, Star, UserPlus, Users } from "lucide-react";
const icons = {
  "Total Customers": Users,
  "New Customers": UserPlus,
  "Returning Customers": HeartHandshake,
  "Average Customer Spend": Star,
};
export default function CustomerInsights({ items = [] }) {
  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow)]">
      <div className="mb-4 flex items-center gap-2">
        <Users size={19} className="text-[var(--primary)]" />
        <h2 className="font-bold text-[var(--heading)]">Customer Insights</h2>
      </div>
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {items.map(({ label, value }) => {
          const Icon = icons[label] || Users;
          return (
            <div key={label} className="rounded-xl bg-[var(--background)] p-3">
              <Icon size={18} className="text-[var(--primary)]" />
              <p className="mt-2 text-xs text-[var(--text-secondary)]">
                {label}
              </p>
              <p className="mt-1 text-xl font-bold text-[var(--heading)]">
                {value}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
