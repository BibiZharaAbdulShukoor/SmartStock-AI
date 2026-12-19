import { useEffect, useState } from "react";
import { Search, Eye } from "lucide-react";
import { getOrders, updateOrder } from "../../services/staffService";
import StaffPageHeader from "../../components/staff-panel/common/StaffPageHeader";
import StatusBadge from "../../components/staff-panel/common/StatusBadge";
export default function MyOrdersPage() {
  const [rows, setRows] = useState(getOrders());
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState(null);
  const refresh = () => setRows(getOrders());
  useEffect(() => {
    window.addEventListener("smartstock-staff-updated", refresh);
    return () =>
      window.removeEventListener("smartstock-staff-updated", refresh);
  }, []);
  return (
    <>
      <StaffPageHeader
        title="My Orders"
        subtitle="Orders assigned to you. Update preparation progress and delivery status."
      />
      <div className="card overflow-hidden">
        <div className="border-b border-[var(--border)] p-4">
          <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] px-3 py-2">
            <Search size={17} />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search order or customer..."
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-[var(--background)] text-xs text-[var(--text-secondary)]">
              <tr>
                {[
                  "Order ID",
                  "Customer",
                  "Dress",
                  "Order date",
                  "Status",
                  "Action",
                ].map((x) => (
                  <th key={x} className="px-5 py-3">
                    {x}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows
                .filter((o) =>
                  (o.customer + o.id + o.dress)
                    .toLowerCase()
                    .includes(q.toLowerCase()),
                )
                .map((o) => (
                  <tr key={o.id} className="border-t border-[var(--border)]">
                    <td className="px-5 py-4 font-semibold text-[var(--primary)]">
                      #{o.id}
                    </td>
                    <td className="px-5 py-4">{o.customer}</td>
                    <td className="px-5 py-4">{o.dress}</td>
                    <td className="px-5 py-4 text-[var(--text-secondary)]">
                      {o.date}
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge status={o.status} />
                    </td>
                    <td className="px-5 py-4">
                      <button
                        onClick={() => setSelected(o)}
                        className="flex items-center gap-1 text-xs font-semibold text-[var(--primary)]"
                      >
                        <Eye size={15} /> Details
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
      {selected && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
          <div className="card w-full max-w-md space-y-4 p-6">
            <div className="flex justify-between">
              <h2 className="text-lg font-bold">Order #{selected.id}</h2>
              <button onClick={() => setSelected(null)}>✕</button>
            </div>
            <p className="text-sm">
              Customer: <b>{selected.customer}</b>
            </p>
            <p className="text-sm">Dress: {selected.dress}</p>
            <p className="text-sm">Date: {selected.date}</p>
            <div>
              <label className="mb-1 block text-xs text-[var(--text-secondary)]">
                Update order status
              </label>
              <select
                value={selected.status}
                onChange={(e) => {
                  updateOrder(selected.id, e.target.value);
                  setSelected({ ...selected, status: e.target.value });
                  refresh();
                }}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-sm"
              >
                <option>Processing</option>
                <option>Preparing</option>
                <option>Ready</option>
                <option>Delivered</option>
              </select>
              <p className="mt-2 text-xs text-[var(--text-secondary)]">
                Staff can update fulfillment status only. Pricing and payment
                details are not editable.
              </p>
            </div>
            <button
              onClick={() => setSelected(null)}
              className="primary-button w-full rounded-xl py-2 text-sm"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
