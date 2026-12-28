import { ChevronUp, ChevronDown, ShoppingBag } from "lucide-react";

import OrderTableRow from "./OrderTableRow";

const OrderTable = ({
  orders = [],
  selectedOrders = [],
  onSelectOrder,
  onSelectAll,
  onView,
  onEdit,
  onCancel,
  onArchive,
  onRestore,
  onDelete,
  onAssignStaff,
  onSort,
  sortField,
  sortDirection,
  isArchivedView = false,
  rowComponent: RowComponent = OrderTableRow,
}) => {
  const allSelected =
    orders.length > 0 &&
    orders.every((order) => selectedOrders.includes(order.id));

  const SortButton = ({ field, children }) => (
    <button
      type="button"
      onClick={() => onSort?.(field)}
      className="inline-flex items-center gap-1.5 whitespace-nowrap font-semibold transition hover:text-[var(--primary)]"
    >
      {children}

      {sortField === field &&
        (sortDirection === "asc" ? (
          <ChevronUp size={14} />
        ) : (
          <ChevronDown size={14} />
        ))}
    </button>
  );

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
      {/* Header */}
      <div className="border-b border-[var(--border)] px-5 py-4">
        <h3 className="font-semibold text-[var(--heading)]">
          {isArchivedView ? "Archived Orders" : "All Orders"}
        </h3>

        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          {isArchivedView
            ? "View and restore archived customer orders."
            : "Manage customer purchase orders."}
        </p>
      </div>

      {/* Empty State */}
      {orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-4 py-14 text-center">
          <ShoppingBag
            size={36}
            className="mb-3 text-[var(--text-secondary)]"
          />

          <p className="font-semibold text-[var(--heading)]">
            {isArchivedView ? "No archived orders" : "No orders found"}
          </p>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            {isArchivedView
              ? "Archived orders will appear here."
              : "Try changing your search or filters."}
          </p>
        </div>
      ) : (
        /* Table */
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[1250px] border-collapse text-left text-sm">
            <thead className="bg-[var(--background)] text-xs uppercase tracking-wide text-[var(--text-secondary)]">
              <tr className="border-b border-[var(--border)]">
                <th className="w-14 px-5 py-5">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={(event) => onSelectAll?.(event.target.checked)}
                    aria-label="Select all orders"
                    className="h-4 w-4 cursor-pointer accent-[var(--primary)]"
                  />
                </th>

                <th className="w-36 px-5 py-5">
                  <SortButton field="orderNumber">Order #</SortButton>
                </th>

                <th className="w-60 px-5 py-5">
                  <SortButton field="customerName">Customer</SortButton>
                </th>

                <th className="w-52 px-5 py-5">Dress</th>

                <th className="w-40 px-5 py-5">
                  <SortButton field="orderDate">Order Date</SortButton>
                </th>

                <th className="w-40 px-5 py-5">
                  <SortButton field="total">Total Amount</SortButton>
                </th>

                <th className="w-40 px-5 py-5">Order Status</th>

                <th className="w-36 px-5 py-5">Payment</th>

                <th className="w-56 px-5 py-5">Assigned Staff</th>

                <th className="w-48 px-5 py-5 text-center">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[var(--border)]">
              {orders.map((order, index) => (
                <RowComponent
                  key={`${order.id || order.orderId || order.orderNumber || "order"}-${index}`}
                  order={order}
                  selected={selectedOrders.includes(order.id)}
                  onSelect={onSelectOrder}
                  onView={onView}
                  onEdit={onEdit}
                  onCancel={onCancel}
                  onArchive={onArchive}
                  onRestore={onRestore}
                  onDelete={onDelete}
                  onAssignStaff={onAssignStaff}
                  isArchivedView={isArchivedView}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default OrderTable;
