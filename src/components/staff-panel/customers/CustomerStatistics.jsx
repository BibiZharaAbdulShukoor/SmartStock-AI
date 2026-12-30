import { useMemo } from "react";

const DATE_RANGES = [
  "This Week",
  "This Month",
  "Last 3 Months",
  "This Year",
];

export default function CustomerStatistics({
  customers = [],
  range = "This Month",
  onRangeChange,
  className = "",
}) {
  const counts = useMemo(() => {
    const now = new Date();
    const start = new Date(now);

    if (range === "This Week") {
      start.setDate(now.getDate() - 6);
    } else if (range === "This Month") {
      start.setDate(1);
    } else if (range === "Last 3 Months") {
      start.setMonth(now.getMonth() - 2, 1);
    } else if (range === "This Year") {
      start.setMonth(0, 1);
    }

    start.setHours(0, 0, 0, 0);

    const filteredCustomers = customers.filter(customer => {
      if (!customer.joined) return false;

      const joined = new Date(`${customer.joined}T00:00:00`);
      return !Number.isNaN(joined.getTime()) &&
        joined >= start &&
        joined <= now;
    });

    return {
      active: filteredCustomers.filter(c => c.status === "Active").length,
      pending: filteredCustomers.filter(c => c.status === "Pending").length,
      inactive: filteredCustomers.filter(c => c.status === "Inactive").length,
    };
  }, [customers, range]);

  const total = counts.active + counts.pending + counts.inactive;
  const activePercent = total ? (counts.active / total) * 100 : 0;
  const pendingPercent = total ? (counts.pending / total) * 100 : 0;

  const chartBackground = total
    ? `conic-gradient(#71866a 0% ${activePercent}%, #d9b96e ${activePercent}% ${activePercent + pendingPercent}%, #d6d3ce ${activePercent + pendingPercent}% 100%)`
    : "conic-gradient(#d6d3ce 0% 100%)";

  return (
    <section className={`rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-bold text-[var(--heading)]">Customer Statistics</h2>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Customer account status
          </p>
        </div>

        <select
          value={range}
          onChange={event => onRangeChange?.(event.target.value)}
          className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2 py-1.5 text-xs text-[var(--heading)]"
          aria-label="Filter customer statistics by date"
        >
          {DATE_RANGES.map(option => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-6">
        <div
          className="relative size-36 shrink-0 rounded-full"
          style={{ background: chartBackground }}
          role="img"
          aria-label={`Customer status: ${counts.active} active, ${counts.pending} pending, ${counts.inactive} inactive`}
        >
          <div className="absolute inset-5 grid place-items-center rounded-full bg-[var(--surface)]">
            <div className="text-center">
              <p className="text-2xl font-bold text-[var(--heading)]">{total}</p>
              <p className="text-[10px] text-[var(--text-secondary)]">Customers</p>
            </div>
          </div>
        </div>

        <div className="space-y-3 text-xs">
          <p className="flex items-center">
            <span className="mr-2 inline-block size-2 rounded-full bg-[#71866a]" />
            Active <b className="ml-2">{counts.active}</b>
          </p>
          <p className="flex items-center">
            <span className="mr-2 inline-block size-2 rounded-full bg-[#d9b96e]" />
            Pending <b className="ml-2">{counts.pending}</b>
          </p>
          <p className="flex items-center">
            <span className="mr-2 inline-block size-2 rounded-full bg-[#d6d3ce]" />
            Inactive <b className="ml-2">{counts.inactive}</b>
          </p>
        </div>
      </div>
    </section>
  );
}
