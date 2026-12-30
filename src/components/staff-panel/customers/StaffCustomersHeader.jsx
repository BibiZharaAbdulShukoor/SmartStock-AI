export default function StaffCustomersHeader({ onAdd, onExport }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold text-[var(--heading)]">My Customers</h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">Manage customer profiles and relationships.</p>
      </div>
      <div className="flex gap-2">
        <button onClick={onExport} className="rounded-xl border border-[var(--border)] px-4 py-2 text-sm">Export Customers</button>
        <button onClick={onAdd} className="rounded-xl bg-[#5f6f5c] px-4 py-2 text-sm font-semibold text-white">+ Add Customer</button>
      </div>
    </div>
  );
}
