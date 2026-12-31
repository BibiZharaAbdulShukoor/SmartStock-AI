export default function CustomerSort({ value, onChange }) {
  return (
    <select value={value} onChange={e => onChange(e.target.value)} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm">
      {["Newest","Oldest","Name A-Z","Name Z-A","Most Orders","Highest Spending"].map(x => <option key={x}>{x}</option>)}
    </select>
  );
}
