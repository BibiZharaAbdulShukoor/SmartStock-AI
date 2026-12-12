import {
  ArrowUpRight,
  ShoppingBag,
  ShoppingCart,
  Users,
  CalendarDays,
} from "lucide-react";

const icons = {
  sales: ShoppingBag,
  orders: ShoppingCart,
  rentals: CalendarDays,
  customers: Users,
};

export default function SummaryCard({ item }) {
  const Icon = icons[item.icon] || ShoppingBag;
  return (
    <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--shadow)] transition hover:-translate-y-0.5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--light-beige)] text-[var(--primary)]">
          <Icon size={21} strokeWidth={1.9} />
        </div>
        <span className="flex items-center gap-1 rounded-full bg-[var(--light-beige)] px-2 py-1 text-xs font-semibold text-[var(--primary)]">
          <ArrowUpRight size={13} /> {item.growth}
        </span>
      </div>
      <p className="mt-4 text-sm font-medium text-[var(--text-secondary)]">
        {item.title}
      </p>
      <p className="mt-1 text-2xl font-bold tracking-tight text-[var(--heading)]">
        {item.value}
      </p>
      <p className="mt-1 text-xs text-[var(--text-secondary)]">{item.note}</p>
    </article>
  );
}
