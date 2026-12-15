export default function StaffSummaryCard({
  title,
  value,
  change,
  icon: Icon,
  color = "gold",
}) {
  const styles = {
    gold: {
      icon: "bg-[var(--light-beige)] text-[var(--primary)]",
      change: "text-[var(--primary)]",
    },
    green: {
      icon: "bg-[var(--light-beige)] text-[var(--primary)]",
      change: "text-[var(--primary)]",
    },
    orange: {
      icon: "bg-[var(--light-beige)] text-[var(--primary)]",
      change: "text-[var(--text-secondary)]",
    },
    brown: {
      icon: "bg-[var(--light-beige)] text-[var(--primary)]",
      change: "text-[var(--primary)]",
    },
  };

  const style = styles[color] || styles.gold;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-center gap-3">
        <div
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${style.icon}`}
        >
          {Icon && <Icon size={31} />}
        </div>

        <div className="min-w-0">
          <p className="text-sm font-medium text-[var(--text-secondary)]">
            {title}
          </p>

          <h3 className="mt-1 font-serif text-3xl font-bold text-[var(--heading)]">
            {value}
          </h3>

          {change && (
            <p className={`mt-1 text-xs font-semibold ${style.change}`}>
              {change}
            </p>
          )}
        </div>
      </div>

      <div className="pointer-events-none absolute -bottom-5 -right-2 rotate-[-25deg] text-[var(--soft-gold)] opacity-50">
        <svg width="75" height="75" viewBox="0 0 75 75" fill="none">
          <path
            d="M8 68C28 48 40 25 68 7M24 51C12 46 10 37 8 30M35 39C50 38 56 29 60 20M48 25C37 17 36 10 36 5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}
