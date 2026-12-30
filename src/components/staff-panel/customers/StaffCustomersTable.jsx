import StaffCustomerRow from "./StaffCustomerRow";

export default function StaffCustomersTable({
  customers = [],
  selectedCustomerIds = [],
  allVisibleSelected = false,
  onToggleAll,
  onToggleCustomer,
  onView,
  onEdit,
  onMore,
  menuId,
  onCopyPhone,
  onViewOrders,
  onCloseMore,
  onAdd,
  hasFilters = false,
}) {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full min-w-[1050px] text-left text-sm">
        <thead className="bg-[var(--background)] text-[11px] uppercase tracking-wide text-[var(--text-secondary)]">
          <tr>
            <th className="px-4 py-3">
              <input
                type="checkbox"
                aria-label="Select all customers"
                checked={allVisibleSelected}
                onChange={onToggleAll}
                className="size-4 accent-[#5f6f5c]"
              />
            </th>
            <th className="px-4 py-3">Customer</th>
            <th className="px-4 py-3">Email</th>
            <th className="px-4 py-3">Phone</th>
            <th className="px-4 py-3">Type</th>
            <th className="px-4 py-3 text-center">Orders</th>
            <th className="px-4 py-3">Total Spent</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Actions</th>
          </tr>
        </thead>

        <tbody>
          {customers.length ? customers.map(customer => (
            <StaffCustomerRow
              key={customer.id}
              customer={customer}
              selected={selectedCustomerIds.includes(customer.id)}
              onSelect={() => onToggleCustomer(customer.id)}
              onView={() => onView(customer)}
              onEdit={() => onEdit(customer)}
              onMore={() => onMore(customer)}
              isMoreOpen={String(menuId) === String(customer.id)}
              onCopyPhone={onCopyPhone}
              onViewOrders={onViewOrders}
              onCloseMore={onCloseMore}
            />
          )) : (
            <tr>
              <td colSpan={9} className="p-8 text-center text-sm text-[var(--text-secondary)]">
                {hasFilters ? "No customers match your filters." : "No customers found."}
                <button
                  type="button"
                  onClick={onAdd}
                  className="ml-2 font-semibold text-[#5f6f5c]"
                >
                  Add customer
                </button>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}