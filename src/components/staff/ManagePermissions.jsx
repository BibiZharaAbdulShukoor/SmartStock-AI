import { useState } from "react";
import { ShieldCheck, Save } from "lucide-react";

const initialPermissions = [
  {
    section: "Dashboard",
    Admin: "Full Access",
    Manager: "View",
    Staff: "Limited",
  },
  {
    section: "Dresses",
    Admin: "Full Access",
    Manager: "Manage",
    Staff: "View",
  },
  {
    section: "Inventory",
    Admin: "Full Access",
    Manager: "Manage",
    Staff: "Limited",
  },
  {
    section: "Customers",
    Admin: "Full Access",
    Manager: "Manage",
    Staff: "Limited",
  },
  {
    section: "Orders",
    Admin: "Full Access",
    Manager: "Manage",
    Staff: "Create & View",
  },
  {
    section: "Rentals",
    Admin: "Full Access",
    Manager: "Manage",
    Staff: "Create & View",
  },
  {
    section: "Reports",
    Admin: "Full Access",
    Manager: "View",
    Staff: "No Access",
  },
  {
    section: "Staff",
    Admin: "Full Access",
    Manager: "Limited",
    Staff: "No Access",
  },
  {
    section: "Settings",
    Admin: "Full Access",
    Manager: "Limited",
    Staff: "No Access",
  },
];

const options = [
  "Full Access",
  "Manage",
  "Create & View",
  "View",
  "Limited",
  "No Access",
];

export default function ManagePermissions() {
  const [permissions, setPermissions] = useState(initialPermissions);
  const [saved, setSaved] = useState(false);

  const updatePermission = (index, role, value) => {
    setPermissions((previous) =>
      previous.map((item, i) =>
        i === index ? { ...item, [role]: value } : item,
      ),
    );

    setSaved(false);
  };

  return (
    <section className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] p-4">
        <div>
          <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-[var(--heading)]">
            <ShieldCheck className="text-[var(--primary)]" />
            Manage Permissions
          </h2>

          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Configure suggested access levels for each role.
          </p>
        </div>

        <button
          onClick={() => setSaved(true)}
          className="flex items-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
        >
          <Save size={16} />
          Save Changes
        </button>
      </div>

      {saved && (
        <p className="mx-4 mt-3 rounded-lg border border-[var(--border)] bg-[var(--light-beige)] px-3 py-2 text-xs font-semibold text-[var(--primary)]">
          Demo changes saved in the current page state only.
        </p>
      )}

      <div className="overflow-x-auto p-4">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="bg-[var(--light-beige)] text-xs text-[var(--heading)]">
            <tr>
              <th className="px-3 py-3">System Section</th>
              <th className="px-3 py-3">Admin</th>
              <th className="px-3 py-3">Manager</th>
              <th className="px-3 py-3">Staff</th>
            </tr>
          </thead>

          <tbody>
            {permissions.map((item, index) => (
              <tr
                key={item.section}
                className="border-b border-[var(--border)]"
              >
                <td className="px-3 py-3 font-semibold text-[var(--heading)]">
                  {item.section}
                </td>

                {["Admin", "Manager", "Staff"].map((role) => (
                  <td key={role} className="px-3 py-2">
                    <select
                      value={item[role]}
                      onChange={(event) =>
                        updatePermission(index, role, event.target.value)
                      }
                      disabled={role === "Admin"}
                      className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-2 py-2 text-xs text-[var(--heading)] outline-none focus:border-[var(--primary)] disabled:bg-[var(--light-beige)] disabled:opacity-70"
                    >
                      {options.map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="m-4 rounded-xl border border-[var(--border)] bg-[var(--light-beige)] p-3 text-xs leading-5 text-[var(--text-secondary)]">
        Important: These settings are a frontend demonstration. Real permission
        enforcement must be implemented in the backend and database policies.
        Hiding frontend controls is not sufficient security.
      </div>
    </section>
  );
}
