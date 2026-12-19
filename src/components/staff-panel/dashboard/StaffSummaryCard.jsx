export default function StaffSummaryCard({
  label,
  value,
  description,
  icon: Icon,
}) {
  return (
    <div className="card flex items-center gap-4 p-5">
      <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-[var(--light-beige)] text-[var(--primary)]">
        {Icon && <Icon size={22} />}
      </div>
      <div className="min-w-0">
        <p className="text-sm text-[var(--text-secondary)]">{label}</p>
        <p className="mt-0.5 text-2xl font-bold text-[var(--heading)]">
          {value}
        </p>
        {description && (
          <p className="mt-1 truncate text-xs text-[var(--text-secondary)]">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
