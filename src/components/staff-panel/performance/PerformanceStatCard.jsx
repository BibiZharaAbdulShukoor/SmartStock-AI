export default function PerformanceStatCard({
  title,
  value,
  subtitle,
  icon,
  tone = "sage",
}) {
  const tones = {
    sage: "bg-[#e9ede5] text-[#5f6f5c]",
    gold: "bg-[#f3eee3] text-[#a18450]",
    cream: "bg-[#f5f1eb] text-[#92795c]",
    muted: "bg-[var(--sidebar-bg)] text-[var(--text-secondary)]",
  };

  return (
    <article className="card flex min-h-[116px] items-center gap-3 p-4 transition hover:-translate-y-1 hover:shadow-md">
      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${tones[tone]}`}>
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs text-[var(--text-secondary)]">{title}</p>
        <p className="mt-1 text-2xl font-bold text-[var(--heading)]">{value}</p>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">{subtitle}</p>
      </div>
    </article>
  );
}
