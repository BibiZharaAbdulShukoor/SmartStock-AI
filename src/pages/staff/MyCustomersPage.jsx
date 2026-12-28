import { useEffect, useState } from "react";
import { Search, UserRound, Phone, Mail, UsersRound } from "lucide-react";
import { getCustomers, updateCustomer } from "../../services/staffService";
import StaffPageHeader from "../../components/staff-panel/common/StaffPageHeader";
export default function MyCustomersPage() {
  const [rows, setRows] = useState(getCustomers());
  const [q, setQ] = useState("");
  const [edit, setEdit] = useState(null);
  const refresh = () => setRows(getCustomers());
  useEffect(() => {
    window.addEventListener("smartstock-staff-updated", refresh);
    return () =>
      window.removeEventListener("smartstock-staff-updated", refresh);
  }, []);
  return (
    <>
      <StaffPageHeader
        title={<span className="inline-flex items-center gap-3"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e9ede5] text-[#5f6f5c]"><UsersRound size={22} /></span><span>Customers</span></span>}
        subtitle="View customer information and update service notes within your access."
      />
      <div className="card overflow-hidden">
        <div className="border-b border-[var(--border)] p-4">
          <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] px-3 py-2">
            <Search size={16} />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search customers..."
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>
        </div>
        <div className="grid gap-3 p-4 md:grid-cols-2">
          {rows
            .filter((c) =>
              (c.name + c.email + c.phone)
                .toLowerCase()
                .includes(q.toLowerCase()),
            )
            .map((c) => (
              <div
                key={c.id}
                className="rounded-xl border border-[var(--border)] p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="grid size-11 place-items-center rounded-full bg-[var(--light-beige)] text-[var(--primary)]">
                    <UserRound />
                  </div>
                  <div>
                    <p className="font-semibold">{c.name}</p>
                    <p className="text-xs text-[var(--text-secondary)]">
                      {c.id} · Joined {c.joined}
                    </p>
                  </div>
                </div>
                <p className="mt-4 flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                  <Mail size={14} />
                  {c.email}
                </p>
                <p className="mt-2 flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                  <Phone size={14} />
                  {c.phone}
                </p>
                <div className="mt-3 rounded-lg bg-[var(--background)] p-3 text-xs text-[var(--text-secondary)]">
                  {c.notes || "No customer notes."}
                </div>
                <button
                  onClick={() => setEdit(c)}
                  className="mt-3 text-xs font-semibold text-[var(--primary)]"
                >
                  Edit service notes
                </button>
              </div>
            ))}
        </div>
      </div>
      {edit && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              updateCustomer(edit.id, { notes: edit.notes });
              setEdit(null);
              refresh();
            }}
            className="card w-full max-w-md space-y-4 p-6"
          >
            <h2 className="font-bold">Customer notes</h2>
            <p className="text-sm">{edit.name}</p>
            <textarea
              value={edit.notes || ""}
              onChange={(e) => setEdit({ ...edit, notes: e.target.value })}
              className="min-h-28 w-full rounded-xl border border-[var(--border)] bg-transparent p-3 text-sm"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEdit(null)}
                className="rounded-xl border border-[var(--border)] px-4 py-2 text-sm"
              >
                Cancel
              </button>
              <button className="primary-button rounded-xl px-4 py-2 text-sm">
                Save notes
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
