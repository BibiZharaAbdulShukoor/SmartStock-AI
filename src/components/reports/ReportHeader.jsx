import { BarChart3, Download, FileSpreadsheet, FileText } from "lucide-react";

export default function ReportHeader({ period, onPeriodChange, onExport }) {
  const ranges = ["7 Days", "30 Days", "3 Months", "1 Year"];
  return (
    <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--light-beige)] text-[var(--primary)]">
          <BarChart3 size={27} />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--heading)] sm:text-3xl">
            Reports &amp; Analytics
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Get insights into your business performance.
          </p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex flex-wrap rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1">
          {ranges.map((range) => (
            <button
              key={range}
              onClick={() => onPeriodChange(range)}
              className={`rounded-lg px-3 py-2 text-xs font-semibold transition sm:text-sm ${period === range ? "bg-[var(--primary)] text-white shadow-sm" : "text-[var(--heading)] hover:bg-[var(--light-beige)]"}`}
            >
              {range}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => onExport("csv")}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-sm font-semibold text-[var(--heading)] transition hover:bg-[var(--light-beige)]"
          >
            <FileSpreadsheet size={16} />{" "}
            <span className="hidden sm:inline">CSV</span>
          </button>
          <button
            onClick={() => onExport("pdf")}
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
          >
            <Download size={16} /> <FileText size={15} /> Export Report
          </button>
        </div>
      </div>
    </div>
  );
}
