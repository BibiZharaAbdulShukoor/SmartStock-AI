import { useState } from "react";

import { Search, Filter, ArrowUpDown, ChevronDown, X } from "lucide-react";

const selectClass =
  "h-10 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--heading)] outline-none focus:border-[var(--primary)]";

export default function StaffFilters({
  search,
  setSearch,
  role,
  setRole,
  status,
  setStatus,
  sort,
  setSort,
  department,
  setDepartment,
}) {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const resetFilters = () => {
    setSearch("");
    setRole("All Roles");
    setStatus("All Status");
    setSort("Newest First");
    setDepartment("All Departments");
  };

  return (
    <div className="mb-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3 shadow-sm">
      <div className="grid grid-cols-1 gap-2 lg:grid-cols-[minmax(200px,1fr)_145px_145px_auto_minmax(150px,auto)]">
        {/* Search */}
        <div className="flex h-10 items-center gap-2 rounded-xl border border-[var(--border)] px-3 focus-within:border-[var(--primary)]">
          <Search size={18} className="text-[var(--primary)]" />

          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search staff by name or email..."
            className="min-w-0 flex-1 bg-transparent text-sm text-[var(--heading)] outline-none placeholder:text-[var(--text-secondary)]"
          />
        </div>

        {/* Role */}
        <div className="relative">
          <select
            value={role}
            onChange={(event) => setRole(event.target.value)}
            className={`${selectClass} w-full appearance-none pr-8`}
          >
            <option>All Roles</option>
            <option>Admin</option>
            <option>Manager</option>
            <option>Staff</option>
          </select>

          <ChevronDown
            size={16}
            className="pointer-events-none absolute right-3 top-3 text-[var(--primary)]"
          />
        </div>

        {/* Status */}
        <div className="relative">
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className={`${selectClass} w-full appearance-none pr-8`}
          >
            <option>All Status</option>
            <option>Active</option>
            <option>Inactive</option>
            <option>On Leave</option>
          </select>

          <ChevronDown
            size={16}
            className="pointer-events-none absolute right-3 top-3 text-[var(--primary)]"
          />
        </div>

        {/* Advanced Filter */}
        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className={`flex h-10 items-center justify-center gap-2 rounded-xl border px-4 text-sm font-semibold transition ${
            showAdvanced
              ? "border-[var(--primary)] bg-[var(--light-beige)] text-[var(--primary-hover)]"
              : "border-[var(--border)] bg-[var(--background)] text-[var(--heading)] hover:bg-[var(--light-beige)]"
          }`}
        >
          <Filter size={17} />
          Filter
        </button>

        {/* Sort */}
        <div className="relative">
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            className={`${selectClass} w-full appearance-none pr-8`}
          >
            <option>Newest First</option>
            <option>Oldest First</option>
            <option>Name A-Z</option>
            <option>Name Z-A</option>
          </select>

          <ChevronDown
            size={16}
            className="pointer-events-none absolute right-3 top-3 text-[var(--primary)]"
          />
        </div>
      </div>

      {showAdvanced && (
        <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-3">
          <label className="text-xs font-semibold text-[var(--heading)]">
            Department
          </label>

          <select
            value={department}
            onChange={(event) => setDepartment(event.target.value)}
            className={selectClass}
          >
            <option>All Departments</option>
            <option>Management</option>
            <option>Sales</option>
            <option>Inventory</option>
            <option>Operations</option>
            <option>Customer Support</option>
            <option>Warehouse</option>
            <option>Marketing</option>
          </select>

          <button
            onClick={resetFilters}
            className="flex items-center gap-1 text-xs font-semibold text-[var(--primary)] hover:underline"
          >
            <X size={14} />
            Reset filters
          </button>
        </div>
      )}

      <div className="mt-2 flex items-center gap-1 text-[11px] text-[var(--text-secondary)]">
        <ArrowUpDown size={13} />
        Search, filter and sort your team members.
      </div>
    </div>
  );
}
