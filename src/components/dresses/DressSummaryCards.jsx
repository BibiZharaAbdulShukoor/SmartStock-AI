import { AlertTriangle, Archive, PackageCheck, Shirt } from "lucide-react";

const cards = [
  {
    key: "total",
    label: "Total Dresses",
    icon: Shirt,
    tone: "bg-[var(--light-beige)] text-[var(--primary)]",
  },
  {
    key: "inStock",
    label: "In Stock",
    icon: PackageCheck,
    tone: "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400",
  },
  {
    key: "lowStock",
    label: "Low Stock",
    icon: AlertTriangle,
    tone: "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-400",
  },
  {
    key: "outOfStock",
    label: "Out of Stock",
    icon: Archive,
    tone: "bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-400",
  },
];

export default function DressSummaryCards({ dresses }) {
  const stats = {
    total: dresses.length,
    inStock: dresses.filter((d) => Number(d.quantity) > 5).length,
    lowStock: dresses.filter(
      (d) => Number(d.quantity) > 0 && Number(d.quantity) <= 5,
    ).length,
    outOfStock: dresses.filter((d) => Number(d.quantity) <= 0).length,
  };

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map(({ key, label, icon: Icon, tone }) => (
        <article
          key={key}
          className="flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm transition-colors duration-300"
        >
          <div
            className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full ${tone}`}
          >
            <Icon size={30} strokeWidth={1.7} />
          </div>

          <div>
            <p className="text-sm text-[var(--text-secondary)]">{label}</p>
            <p className="mt-1 text-3xl font-semibold text-[var(--heading)]">
              {stats[key].toLocaleString()}
            </p>
          </div>
        </article>
      ))}
    </section>
  );
}
