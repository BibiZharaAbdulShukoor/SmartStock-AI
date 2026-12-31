import CustomerTypeBadge from "./CustomerTypeBadge";
import CustomerStatusBadge from "./CustomerStatusBadge";
import CustomerActions from "./CustomerActions";

export default function StaffCustomerRow({
  customer, selected, onSelect, onView, onEdit, onMore,
  isMoreOpen, onCopyPhone, onViewOrders, onCloseMore
}) {
  const initial = (customer.name || "C").slice(0, 1).toUpperCase();

  return (
    <tr className="border-t border-[var(--border)] hover:bg-[var(--background)]">
      <td className="px-4 py-4">
        <input type="checkbox" checked={selected} onChange={onSelect}
          aria-label={`Select ${customer.name || "customer"}`}
          className="size-4 accent-[#5f6f5c]" />
      </td>
      <td className="px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-full bg-[#e9ede5] font-semibold text-[#5f6f5c]">
            <span>{initial}</span>
            {customer.avatar && (
              <img src={customer.avatar} alt={`${customer.name || "Customer"} profile`}
                className="absolute inset-0 size-full rounded-full object-cover"
                onError={e => { e.currentTarget.style.display = "none"; }} />
            )}
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-[var(--heading)]">{customer.name || "Unnamed"}</p>
            <p className="text-xs text-[var(--text-secondary)]">{customer.id}</p>
          </div>
        </div>
      </td>
      <td className="px-4 py-4 text-[13px]">{customer.email || "—"}</td>
      <td className="whitespace-nowrap px-4 py-4 text-left text-[13px] font-medium tabular-nums text-[var(--heading)]" dir="ltr">
        {customer.phone || "—"}
      </td>
      <td className="px-4 py-4">
        <CustomerTypeBadge type={customer.type || customer.segment || "Regular"} />
      </td>
      <td className="px-4 py-4 text-center tabular-nums">{customer.orders ?? customer.totalOrders ?? 0}</td>
      <td className="whitespace-nowrap px-4 py-4 tabular-nums">
        ${Number(customer.spent ?? customer.totalSpent ?? 0).toLocaleString()}
      </td>
      <td className="px-4 py-4">
        <CustomerStatusBadge status={customer.status || "Active"} />
      </td>
      <td className="px-4 py-4">
        <CustomerActions customer={customer} onView={onView} onEdit={onEdit}
          onMore={onMore} isMoreOpen={isMoreOpen} onCopyPhone={onCopyPhone}
          onViewOrders={onViewOrders} onCloseMore={onCloseMore} />
      </td>
    </tr>
  );
}
