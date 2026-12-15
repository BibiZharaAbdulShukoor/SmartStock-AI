import StaffActions from "./StaffActions";

const roleStyles = {
  Admin: "bg-[var(--light-beige)] text-[var(--primary)]",
  Manager: "bg-[var(--light-beige)] text-[var(--primary)]",
  Staff: "bg-[var(--light-beige)] text-[var(--primary)]",
};

const statusStyles = {
  Active: "bg-[var(--light-beige)] text-[var(--primary)]",
  Inactive: "bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-400",
  "On Leave": "bg-[var(--soft-gold)] text-[var(--heading)]",
};

export default function StaffTableRow({
  staff,
  selected,
  onSelect,
  onView,
  onEdit,
  onDelete,
}) {
  return (
    <tr className="border-t border-[var(--border)] transition hover:bg-[var(--light-beige)]">
      <td className="px-3 py-2.5">
        <input
          type="checkbox"
          checked={selected}
          onChange={(event) => onSelect(staff.id, event.target.checked)}
          className="h-4 w-4 cursor-pointer accent-[var(--primary)]"
        />
      </td>

      <td className="min-w-[190px] px-3 py-2.5">
        <button
          onClick={() => onView(staff)}
          className="flex items-center gap-2.5 text-left"
        >
          <img
            src={staff.image}
            alt={staff.name}
            className="h-9 w-9 rounded-full border-2 border-[var(--border)] object-cover"
          />

          <span className="whitespace-nowrap text-sm font-semibold text-[var(--heading)] hover:text-[var(--primary)]">
            {staff.name}
          </span>
        </button>
      </td>

      <td className="whitespace-nowrap px-3 py-2.5 text-xs text-[var(--text-secondary)]">
        {staff.email}
      </td>

      <td className="whitespace-nowrap px-3 py-2.5 text-xs text-[var(--text-secondary)]">
        {staff.phone}
      </td>

      <td className="px-3 py-2.5">
        <span
          className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${roleStyles[staff.role]}`}
        >
          {staff.role}
        </span>
      </td>

      <td className="whitespace-nowrap px-3 py-2.5 text-xs text-[var(--text-secondary)]">
        {staff.department}
      </td>

      <td className="px-3 py-2.5">
        <span
          className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[staff.status]}`}
        >
          <span className="h-2 w-2 rounded-full bg-current" />
          {staff.status}
        </span>
      </td>

      <td className="whitespace-nowrap px-3 py-2.5 text-xs text-[var(--text-secondary)]">
        {staff.joinDate}
      </td>

      <td className="px-3 py-2.5">
        <StaffActions
          staff={staff}
          onView={onView}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      </td>
    </tr>
  );
}
