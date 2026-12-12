import { HeartHandshake, Star, UserPlus, Users } from "lucide-react";
const items = [
  { label: "Total Customers", value: "2,480", icon: Users },
  { label: "New Customers", value: "186", icon: UserPlus },
  { label: "Returning Customers", value: "64%", icon: HeartHandshake },
  { label: "Average Order Value", value: "$185", icon: Star },
];
export default function CustomerInsights() {
  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow)]">
      <div className="mb-4 flex items-center gap-2">
        <Users size={19} className="text-[var(--primary)]" />
        <h2 className="font-bold text-[var(--heading)]">Customer Insights</h2>
      </div>
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {items.map(({ label, value, icon: Icon }) => (
          <div key={label} className="rounded-xl bg-[var(--background)] p-3">
            <Icon size={18} className="text-[var(--primary)]" />
            <p className="mt-2 text-xs text-[var(--text-secondary)]">{label}</p>
            <p className="mt-1 text-xl font-bold text-[var(--heading)]">
              {value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
