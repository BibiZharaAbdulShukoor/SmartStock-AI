export default function CustomerSearch({ value, onChange }) {
  return (
    <input value={value} onChange={e => onChange(e.target.value)} placeholder="Search name, email, phone or ID..." className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm outline-none focus:border-[#5f6f5c]" />
  );
}
