import { X, Printer, Save, Truck } from "lucide-react";
import OrderStatusBadge from "./OrderStatusBadge";
import OrderPreparationChecklist, {
  checklistComplete,
} from "./OrderPreparationChecklist";
export default function OrderDetailsDrawer({
  order,
  onClose,
  checklist,
  onChecklistChange,
  onStatusChange,
  onSaveNotes,
  notes,
  setNotes,
}) {
  if (!order) return null;
  const items = order.items || [];
  const money = (n) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(Number(n || 0));
  return (
    <div
      className="fixed inset-0 z-[80] flex justify-end bg-black/40"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <aside className="h-full w-full max-w-xl overflow-y-auto bg-[var(--surface)] p-5 shadow-2xl sm:p-7">
        <div className="mb-6 flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Order details
            </p>
            <h2 className="mt-1 text-xl font-bold text-[var(--heading)]">
              {order.orderNumber || order.id}
            </h2>
            <div className="mt-2">
              <OrderStatusBadge status={order.orderStatus} />
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-[var(--background)]"
          >
            <X />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <Info label="Customer" value={order.customerName} />
          <Info label="Phone" value={order.customerPhone} />
          <Info
            label="Order date"
            value={order.orderDate || order.createdAt?.slice(0, 10)}
          />
          <Info
            label="Payment"
            value={`${order.paymentMethod || "—"} · ${order.paymentStatus || "—"}`}
          />
          <Info
            label="Delivery address"
            value={order.shippingAddress || "—"}
            wide
          />
          <Info label="Total" value={money(order.total)} />
        </div>
        <h3 className="mb-3 mt-6 font-bold">Ordered items</h3>
        <div className="space-y-2">
          {items.map((it, i) => (
            <div
              key={i}
              className="flex justify-between rounded-xl border border-[var(--border)] p-3 text-sm"
            >
              <div>
                <b>{it.dressName || it.name || "Dress"}</b>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Size: {it.size || "—"} · Color: {it.color || "—"} · Qty:{" "}
                  {it.quantity || 1}
                </p>
              </div>
              <b>{money((it.price || 0) * (it.quantity || 1))}</b>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <h3 className="mb-3 font-bold">Preparation checklist</h3>
          <OrderPreparationChecklist
            value={checklist}
            onChange={onChecklistChange}
          />
          <p className="mt-2 text-xs text-[var(--text-secondary)]">
            All checks are required before marking the order as delivered.
          </p>
        </div>
        <div className="mt-6">
          <label className="mb-2 block text-sm font-semibold">
            Internal staff notes
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] p-3 text-sm outline-none focus:ring-2 focus:ring-[var(--primary)]"
            placeholder="Preparation notes (visible to staff/admin)"
          />
          <button
            onClick={onSaveNotes}
            className="mt-2 inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-3 py-2 text-sm"
          >
            <Save size={15} />
            Save notes
          </button>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm"
          >
            <Printer size={16} />
            Print details
          </button>
          {["Ready", "Shipped"].includes(order.orderStatus) && (
            <button
              disabled={!checklistComplete(checklist)}
              onClick={() => onStatusChange("Delivered")}
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Truck size={16} />
              Confirm delivered
            </button>
          )}
        </div>
      </aside>
    </div>
  );
}
function Info({ label, value, wide }) {
  return (
    <div
      className={`rounded-xl bg-[var(--background)] p-3 ${wide ? "col-span-2" : ""}`}
    >
      <p className="text-xs text-[var(--text-secondary)]">{label}</p>
      <p className="mt-1 break-words font-medium text-[var(--heading)]">
        {value || "—"}
      </p>
    </div>
  );
}
