import { SquareCheckBig } from "lucide-react";
import StaffTableRow from "./StaffTableRow";
import StaffEmptyState from "./StaffEmptyState";

export default function StaffTable({
  staff,
  selectedIds,
  onSelectAll,
  onSelect,
  onView,
  onEdit,
  onDelete,
}) {
  const allSelected =
    staff.length > 0 &&
    staff.every((person) => selectedIds.includes(person.id));

  if (!staff.length) {
    return <StaffEmptyState />;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[1050px] border-collapse text-left">
        <thead className="bg-[var(--light-beige)]">
          <tr className="text-xs font-bold text-[var(--heading)]">
            <th className="px-3 py-3">
              <input
                type="checkbox"
                checked={allSelected}
                onChange={(event) => onSelectAll(event.target.checked)}
                className="h-4 w-4 accent-[var(--primary)]"
              />
            </th>

            <th className="px-3 py-3">Staff Member</th>
            <th className="px-3 py-3">Email</th>
            <th className="px-3 py-3">Phone</th>
            <th className="px-3 py-3">Role</th>
            <th className="px-3 py-3">Department</th>
            <th className="px-3 py-3">Status</th>
            <th className="px-3 py-3">Join Date</th>

            <th className="px-3 py-3 text-center">
              <SquareCheckBig size={15} className="mx-auto" />
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {staff.map((person) => (
            <StaffTableRow
              key={person.id}
              staff={person}
              selected={selectedIds.includes(person.id)}
              onSelect={onSelect}
              onView={onView}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
