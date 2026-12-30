export default function CustomerSummaryCard({ item }) {
  const Icon = item.icon;

  return (
    <div className="min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
      <div className="flex items-center gap-4">
        <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#e9ede5] text-[#5f6f5c]">
          {Icon && <Icon size={21} />}
        </div>
        <div className="min-w-0 text-left">
          <p className="text-sm font-medium text-[var(--text-secondary)]">{item.label}</p>
          <p className="mt-1 text-2xl font-bold text-[var(--heading)]">{item.value}</p>
        </div>
      </div>
      {item.note && <p className="mt-3 text-xs text-[var(--text-secondary)]">{item.note}</p>}
    </div>
  );
}
