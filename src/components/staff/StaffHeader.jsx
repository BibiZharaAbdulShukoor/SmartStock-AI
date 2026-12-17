import { Users, Download, Plus } from "lucide-react";

export default function StaffHeader({ onAdd, onExport }) {
  return (
    <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--light-beige)] text-[var(--primary)] shadow-sm">
          <Users size={34} />
        </div>

        <div>
          <h1 className="font-serif text-3xl font-bold text-[var(--heading)] sm:text-4xl">
            Staff Management
          </h1>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Manage your team and control access.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={onExport}
          className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm font-semibold text-[var(--heading)] transition hover:bg-[var(--light-beige)]"
        >
          <Download size={18} />
          Export Staff
        </button>

        <button
          onClick={onAdd}
          className="flex items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--primary-hover)]"
        >
          <Plus size={20} />
          Add New Staff
        </button>
      </div>
    </div>
  );
}
