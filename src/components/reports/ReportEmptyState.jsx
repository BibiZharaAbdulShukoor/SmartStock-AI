import { FileSearch } from "lucide-react";
export default function ReportEmptyState({
  title = "No report data found",
  description = "Try changing your filters or date range.",
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface)] px-6 py-14 text-center">
      <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--light-beige)] text-[var(--primary)]">
        <FileSearch size={23} />
      </span>
      <h3 className="font-semibold text-[var(--heading)]">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-[var(--text-secondary)]">
        {description}
      </p>
    </div>
  );
}
