import { Download, UserCheck, Building2, X } from "lucide-react";

export default function BulkActions({
  count,
  onExport,
  onChangeStatus,
  onAssignDepartment,
  onClear,
}) {
  if (!count) return null;

  return (
    <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--light-beige)] p-3">
      <span className="mr-auto text-sm font-bold text-[var(--heading)]">
        {count} staff selected
      </span>

      <button
        onClick={onExport}
        className="flex items-center gap-1.5 rounded-lg bg-[var(--surface)] px-3 py-2 text-xs font-semibold text-[var(--primary)] hover:bg-[var(--light-beige)]"
      >
        <Download size={15} />
        Export Selected
      </button>

      <select
        defaultValue=""
        onChange={(event) => {
          if (event.target.value) {
            onChangeStatus(event.target.value);
            event.target.value = "";
          }
        }}
        className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2 py-2 text-xs text-[var(--heading)] outline-none"
      >
        <option value="" disabled>
          Change Status
        </option>
        <option value="Active">Active</option>
        <option value="Inactive">Inactive</option>
        <option value="On Leave">On Leave</option>
      </select>

      <select
        defaultValue=""
        onChange={(event) => {
          if (event.target.value) {
            onAssignDepartment(event.target.value);
            event.target.value = "";
          }
        }}
        className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2 py-2 text-xs text-[var(--heading)] outline-none"
      >
        <option value="" disabled>
          Assign Department
        </option>
        <option>Management</option>
        <option>Sales</option>
        <option>Inventory</option>
        <option>Operations</option>
        <option>Customer Support</option>
        <option>Warehouse</option>
        <option>Marketing</option>
      </select>

      <button
        onClick={onClear}
        title="Clear selection"
        className="rounded-lg p-2 text-[var(--primary)] hover:bg-[var(--surface)]"
      >
        <X size={16} />
      </button>
    </div>
  );
}
