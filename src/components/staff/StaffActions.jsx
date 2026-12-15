import { Eye, Pencil, Trash2 } from "lucide-react";

export default function StaffActions({ staff, onView, onEdit, onDelete }) {
  return (
    <div className="flex items-center justify-center gap-1.5">
      <button
        onClick={() => onView(staff)}
        title="View Staff"
        className="rounded-lg bg-[var(--light-beige)] p-2 text-[var(--primary)] transition hover:bg-[var(--soft-gold)]"
      >
        <Eye size={16} />
      </button>

      <button
        onClick={() => onEdit(staff)}
        title="Edit Staff"
        className="rounded-lg bg-[var(--light-beige)] p-2 text-[var(--primary)] transition hover:bg-[var(--soft-gold)]"
      >
        <Pencil size={16} />
      </button>

      <button
        onClick={() => onDelete(staff)}
        title="Delete Staff"
        className="rounded-lg bg-red-100 p-2 text-red-600 transition hover:bg-red-200 dark:bg-red-950 dark:text-red-400 dark:hover:bg-red-900"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}
