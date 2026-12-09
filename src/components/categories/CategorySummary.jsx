import { Shirt, Users, Star, ChartNoAxesColumnIncreasing } from "lucide-react";

const summary = [
  {
    title: "Total Categories",
    value: "8",
    subtitle: "↑ +1 new",
    icon: Shirt,
  },
  {
    title: "Total Dresses",
    value: "1,248",
    subtitle: "↑ +12%",
    icon: Users,
  },
  {
    title: "Popular Category",
    value: "Evening Dress",
    subtitle: "32%",
    icon: Star,
  },
  {
    title: "Total Value",
    value: "$45,320",
    subtitle: "↑ +20%",
    icon: ChartNoAxesColumnIncreasing,
  },
];

export default function CategorySummary() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {summary.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm transition-colors duration-300"
          >
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[var(--light-beige)] text-[var(--primary)]">
              <Icon size={31} strokeWidth={1.7} />
            </div>

            <div className="min-w-0">
              <p className="text-sm text-[var(--text-secondary)]">
                {item.title}
              </p>

              <h2 className="mt-1 truncate font-serif text-2xl font-bold text-[var(--heading)]">
                {item.value}
              </h2>

              <p className="mt-1 text-xs font-semibold text-green-600 dark:text-green-400">
                {item.subtitle}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
