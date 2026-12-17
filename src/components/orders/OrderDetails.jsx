import {
  User,
  Mail,
  Phone,
  MapPin,
  ShoppingBag,
  CreditCard,
  CalendarDays,
  Hash,
  FileText,
} from "lucide-react";

// Display complete information about one customer order.
const OrderDetails = ({ order }) => {
  if (!order) {
    return (
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
        <ShoppingBag
          size={36}
          className="mx-auto mb-3 text-[var(--text-secondary)]"
        />
        <p className="font-medium text-[var(--heading)]">
          Order not found
        </p>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          The requested order could not be found.
        </p>
      </div>
    );
  }

  const items = Array.isArray(order.items) ? order.items : [];
  const currency = (value) =>
    `$${Number(value || 0).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const orderDate = order.orderDate || order.createdAt;

  return (
    <div className="space-y-6">
      {/* Customer and order information */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <InfoCard title="Customer Information" icon={User}>
          <InfoRow icon={User} label="Customer" value={order.customerName} />
          <InfoRow icon={Mail} label="Email" value={order.customerEmail} />
          <InfoRow icon={Phone} label="Phone" value={order.customerPhone} />
          <InfoRow
            icon={MapPin}
            label="Shipping Address"
            value={order.shippingAddress}
          />
        </InfoCard>

        <InfoCard title="Order Information" icon={ShoppingBag}>
          <InfoRow
            icon={Hash}
            label="Order Number"
            value={order.orderNumber || order.id}
          />
          <InfoRow
            icon={CalendarDays}
            label="Order Date"
            value={formatDate(orderDate)}
          />
          <InfoRow
            icon={ShoppingBag}
            label="Order Status"
            value={order.orderStatus}
          />
          <InfoRow
            icon={CreditCard}
            label="Payment Status"
            value={order.paymentStatus}
          />
          <InfoRow
            icon={CreditCard}
            label="Payment Method"
            value={order.paymentMethod}
          />
        </InfoCard>
      </div>

      {/* Purchased dress items */}
      <section className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
        <div className="border-b border-[var(--border)] p-5">
          <h2 className="flex items-center gap-2 font-semibold text-[var(--heading)]">
            <ShoppingBag size={19} className="text-[var(--primary)]" />
            Ordered Items
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="bg-[var(--background)] text-[var(--text-secondary)]">
              <tr>
                <th className="px-5 py-3 font-medium">Dress</th>
                <th className="px-5 py-3 font-medium">Quantity</th>
                <th className="px-5 py-3 font-medium">Unit Price</th>
                <th className="px-5 py-3 text-right font-medium">Subtotal</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[var(--border)]">
              {items.map((item, index) => (
                <tr key={item.dressId || index}>
                  <td className="px-5 py-4 font-medium text-[var(--heading)]">
                    {item.dressName || "Unnamed Dress"}
                  </td>
                  <td className="px-5 py-4 text-[var(--text-secondary)]">
                    {Number(item.quantity || 0)}
                  </td>
                  <td className="px-5 py-4 text-[var(--text-secondary)]">
                    {currency(item.price)}
                  </td>
                  <td className="px-5 py-4 text-right font-medium text-[var(--heading)]">
                    {currency(
                      Number(item.quantity || 0) * Number(item.price || 0)
                    )}
                  </td>
                </tr>
              ))}

              {items.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className="px-5 py-8 text-center text-[var(--text-secondary)]"
                  >
                    No items recorded for this order.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Payment summary */}
      <section className="ml-auto w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
        <h2 className="mb-4 flex items-center gap-2 font-semibold text-[var(--heading)]">
          <CreditCard size={19} className="text-[var(--primary)]" />
          Payment Summary
        </h2>

        <SummaryRow label="Subtotal" value={currency(order.subtotal)} />
        <SummaryRow label="Discount" value={`-${currency(order.discount)}`} />
        <SummaryRow
          label="Shipping"
          value={currency(order.shippingFee || order.shippingCost)}
        />

        <div className="my-3 border-t border-[var(--border)]" />

        <div className="flex items-center justify-between gap-4">
          <span className="font-semibold text-[var(--heading)]">
            Total Amount
          </span>
          <span className="text-xl font-bold text-[var(--primary)]">
            {currency(order.total)}
          </span>
        </div>
      </section>

      {/* Order notes */}
      {order.notes && (
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <h2 className="mb-2 flex items-center gap-2 font-semibold text-[var(--heading)]">
            <FileText size={18} className="text-[var(--primary)]" />
            Order Notes
          </h2>
          <p className="whitespace-pre-wrap text-sm text-[var(--text-secondary)]">
            {order.notes}
          </p>
        </section>
      )}
    </div>
  );
};

// Reusable information card.
const InfoCard = ({ title, icon: Icon, children }) => (
  <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
    <h2 className="mb-4 flex items-center gap-2 font-semibold text-[var(--heading)]">
      <Icon size={19} className="text-[var(--primary)]" />
      {title}
    </h2>
    <div className="space-y-4">{children}</div>
  </section>
);

// Reusable information row.
const InfoRow = ({ icon: Icon, label, value }) => (
  <div className="flex items-start gap-3">
    <Icon
      size={17}
      className="mt-0.5 shrink-0 text-[var(--text-secondary)]"
    />
    <div className="min-w-0 flex-1">
      <p className="text-xs text-[var(--text-secondary)]">{label}</p>
      <p className="mt-0.5 break-words text-sm font-medium text-[var(--heading)]">
        {value || "Not provided"}
      </p>
    </div>
  </div>
);

// Reusable payment summary row.
const SummaryRow = ({ label, value }) => (
  <div className="mb-3 flex items-center justify-between gap-4 text-sm">
    <span className="text-[var(--text-secondary)]">{label}</span>
    <span className="font-medium text-[var(--heading)]">{value}</span>
  </div>
);

// Format order date safely.
const formatDate = (value) => {
  if (!value) return "Not provided";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Not provided";

  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

export default OrderDetails;
