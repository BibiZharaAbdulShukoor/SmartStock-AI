import { Users } from "lucide-react";

export default function StaffEmptyState() {
  return (
    <div className="flex min-h-64 flex-col items-center justify-center px-5 py-10 text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--light-beige)] text-[var(--primary)]">
        <Users size={32} />
      </div>

      <h3 className="font-serif text-xl font-bold text-[var(--heading)]">
        No Staff Found
      </h3>

      <p className="mt-2 max-w-sm text-sm text-[var(--text-secondary)]">
        No staff members match your search or selected filters. Try changing
        your filters.
      </p>
    </div>
  );
}
