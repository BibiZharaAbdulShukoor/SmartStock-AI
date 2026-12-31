export default function CustomerFilters({ type, status, onTypeChange, onStatusChange, onReset }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <select value={type} onChange={e => onTypeChange(e.target.value)} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm">
        {["All Types","Regular","Premium","VIP"].map(x => <option key={x}>{x}</option>)}
      </select>
      <select value={status} onChange={e => onStatusChange(e.target.value)} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm">
        {["All Statuses","Active","Pending","Inactive","Blocked"].map(x => <option key={x}>{x}</option>)}
      </select>
      <button onClick={onReset} className="rounded-xl border border-[var(--border)] px-3 py-2 text-sm">Reset Filters</button>
    </div>
  );
}
