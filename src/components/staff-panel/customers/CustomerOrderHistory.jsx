export default function CustomerOrderHistory({ orders = [] }) {
  return (
    <section className="rounded-xl border border-[var(--border)] p-4">
      <h3 className="mb-3 font-semibold">Order History ({orders.length})</h3>
      {orders.length ? orders.map((order, index) => (
        <div key={order.id || order.orderId || index} className="flex justify-between gap-3 border-t border-[var(--border)] py-3 text-sm">
          <div><p className="font-medium">{order.orderNumber || order.id || `Order ${index + 1}`}</p><p className="text-xs text-[var(--text-secondary)]">{order.createdAt || order.orderDate || "Date unavailable"}</p></div>
          <span className="font-semibold">${Number(order.total ?? order.totalAmount ?? order.grandTotal ?? 0).toLocaleString()}</span>
        </div>
      )) : <p className="text-sm text-[var(--text-secondary)]">No orders recorded.</p>}
    </section>
  );
}
