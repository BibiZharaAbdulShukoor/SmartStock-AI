import { ChartNoAxesCombined } from "lucide-react";

export default function PerformanceEmptyState() {
  return (
    <div className="card flex flex-col items-center px-5 py-12 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e9ede5] text-[#5f6f5c]">
        <ChartNoAxesCombined size={26} />
      </div>

      <h2 className="mt-4 font-semibold text-[var(--heading)]">
        No performance data available
      </h2>

      <p className="mt-2 max-w-md text-sm text-[var(--text-secondary)]">
        Performance information will appear here when tasks, orders or rentals
        are assigned to your staff account and activity is recorded.
      </p>
    </div>
  );
}
