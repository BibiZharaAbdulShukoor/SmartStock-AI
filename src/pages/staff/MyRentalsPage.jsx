import { useEffect, useState } from "react";
import { getRentals, updateRental } from "../../services/staffService";
import StaffPageHeader from "../../components/staff-panel/common/StaffPageHeader";
import StatusBadge from "../../components/staff-panel/common/StatusBadge";
export default function MyRentalsPage() {
  const [rows, setRows] = useState(getRentals());
  const [selected, setSelected] = useState(null);
  const refresh = () => setRows(getRentals());
  useEffect(() => {
    window.addEventListener("smartstock-staff-updated", refresh);
    return () =>
      window.removeEventListener("smartstock-staff-updated", refresh);
  }, []);
  return (
    <>
      <StaffPageHeader
        title="My Rentals"
        subtitle="Prepare dresses, confirm pickup readiness and record returns."
      />
      <div className="grid gap-4 lg:grid-cols-2">
        {rows.map((r) => (
          <div key={r.id} className="card p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[var(--primary)]">
                  RENTAL #{r.id}
                </p>
                <h2 className="mt-1 font-bold text-[var(--heading)]">
                  {r.dress}
                </h2>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {r.customer}
                </p>
              </div>
              <StatusBadge status={r.status} />
            </div>
            <div className="my-5 grid grid-cols-2 gap-3 rounded-xl bg-[var(--background)] p-3 text-sm">
              <div>
                <p className="text-xs text-[var(--text-secondary)]">
                  Pickup date
                </p>
                <p className="mt-1 font-semibold">{r.pickupDate}</p>
              </div>
              <div>
                <p className="text-xs text-[var(--text-secondary)]">
                  Return date
                </p>
                <p className="mt-1 font-semibold">{r.returnDate}</p>
              </div>
            </div>
            <button
              onClick={() => setSelected(r)}
              className="primary-button w-full rounded-xl py-2.5 text-sm font-semibold"
            >
              Manage rental
            </button>
          </div>
        ))}
      </div>
      {selected && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
          <div className="card w-full max-w-md space-y-4 p-6">
            <div className="flex justify-between">
              <h2 className="font-bold">Rental #{selected.id}</h2>
              <button onClick={() => setSelected(null)}>✕</button>
            </div>
            <p className="text-sm">
              {selected.customer} · {selected.dress}
            </p>
            <label className="block text-xs text-[var(--text-secondary)]">
              Update rental fulfillment status
            </label>
            <select
              value={selected.status}
              onChange={(e) => {
                updateRental(selected.id, e.target.value);
                setSelected({ ...selected, status: e.target.value });
                refresh();
              }}
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-sm"
            >
              <option>Preparing</option>
              <option>Ready for Pickup</option>
              <option>Rented</option>
              <option>Returned</option>
            </select>
            <p className="text-xs text-[var(--text-secondary)]">
              You can record preparation, pickup and return. Rental price and
              contract terms require manager permission.
            </p>
            <button
              onClick={() => setSelected(null)}
              className="primary-button w-full rounded-xl py-2"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </>
  );
}
