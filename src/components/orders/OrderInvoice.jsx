import { useRef } from "react";
import { Printer, FileText } from "lucide-react";

// Printable invoice for a customer purchase order.
const OrderInvoice = ({ order }) => {
  const invoiceRef = useRef(null);

  if (!order) {
    return (
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-center text-[var(--text-secondary)]">
        Invoice information is not available.
      </div>
    );
  }

  const items = Array.isArray(order.items) ? order.items : [];
  const calculatedSubtotal = items.reduce((sum, item) => sum + Number(item.quantity || 0) * Number(item.price || 0), 0);
  const subtotal = Number(order.subtotal ?? calculatedSubtotal);

  const currency = (value) =>
    `$${Number(value || 0).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const handlePrint = () => {
    window.print();
  };

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-semibold text-[var(--heading)]">
            <FileText size={20} className="text-[var(--primary)]" />
            Order Invoice
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Review and print the customer invoice.
          </p>
        </div>

        <button
          type="button"
          onClick={handlePrint}
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--hover)]"
        >
          <Printer size={17} />
          Print Invoice
        </button>
      </div>

      <div
        ref={invoiceRef}
        className="invoice-print rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-8 print:border-0 print:p-0 print:shadow-none"
      >
        <div className="flex flex-col justify-between gap-5 border-b border-[var(--border)] pb-6 sm:flex-row">
          <div>
            <h1 className="text-2xl font-bold tracking-wide text-[var(--primary)]">
              SmartStock AI
            </h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Luxury Bridal & Evening Wear
            </p>
          </div>

          <div className="sm:text-right">
            <h2 className="text-2xl font-bold text-[var(--heading)]">
              INVOICE
            </h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Invoice No: {order.orderNumber || order.id}
            </p>
            <p className="text-sm text-[var(--text-secondary)]">
              Date: {formatDate(order.orderDate || order.createdAt)}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 py-6 sm:grid-cols-2">
          <div>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Bill To
            </h3>
            <p className="font-semibold text-[var(--heading)]">
              {order.customerName || "Customer"}
            </p>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {order.customerEmail || "No email provided"}
            </p>
            <p className="text-sm text-[var(--text-secondary)]">
              {order.customerPhone || "No phone provided"}
            </p>
          </div>

          <div>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Ship To
            </h3>
            <p className="whitespace-pre-line text-sm text-[var(--heading)]">
              {order.shippingAddress || "No shipping address provided"}
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead className="border-y border-[var(--border)] bg-[var(--background)] text-[var(--text-secondary)]">
              <tr>
                <th className="px-3 py-3 font-medium">Description</th>
                <th className="px-3 py-3 font-medium">Qty</th>
                <th className="px-3 py-3 font-medium">Unit Price</th>
                <th className="px-3 py-3 text-right font-medium">Amount</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[var(--border)]">
              {items.map((item, index) => (
                <tr key={item.dressId || index}>
                  <td className="px-3 py-4 font-medium text-[var(--heading)]">
                    {item.dressName || "Dress"}
                  </td>
                  <td className="px-3 py-4 text-[var(--text-secondary)]">
                    {Number(item.quantity || 0)}
                  </td>
                  <td className="px-3 py-4 text-[var(--text-secondary)]">
                    {currency(item.price)}
                  </td>
                  <td className="px-3 py-4 text-right font-medium text-[var(--heading)]">
                    {currency(
                      Number(item.quantity || 0) * Number(item.price || 0)
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="ml-auto mt-6 w-full max-w-xs space-y-3">
          <InvoiceRow label="Subtotal" value={currency(subtotal)} />
          <InvoiceRow
            label="Discount"
            value={`-${currency(order.discount)}`}
          />
          <InvoiceRow
            label="Shipping Fee"
            value={currency(order.shippingFee || order.shippingCost)}
          />

          <div className="border-t border-[var(--border)] pt-3">
            <InvoiceRow
              label="Total Amount"
              value={currency(order.total)}
              strong
            />
          </div>
        </div>

        <div className="mt-8 border-t border-[var(--border)] pt-5">
          <p className="text-sm text-[var(--text-secondary)]">
            Payment Method:{" "}
            <span className="font-medium text-[var(--heading)]">
              {order.paymentMethod || "Not specified"}
            </span>
          </p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Payment Status:{" "}
            <span className="font-medium text-[var(--heading)]">
              {order.paymentStatus || "Pending"}
            </span>
          </p>
          <p className="mt-5 text-center text-sm text-[var(--text-secondary)]">
            Thank you for shopping with SmartStock AI!
          </p>
        </div>
      </div>

      <style>
        {`
          @media print {
            body * {
              visibility: hidden;
            }

            .invoice-print,
            .invoice-print * {
              visibility: visible;
            }

            .invoice-print {
              position: absolute;
              left: 0;
              top: 0;
              width: 100%;
            }
          }

          @page {
            margin: 15mm;
          }
        `}
      </style>
    </section>
  );
};

// Reusable invoice amount row.
const InvoiceRow = ({ label, value, strong = false }) => (
  <div className="flex items-center justify-between gap-4">
    <span
      className={`text-sm ${
        strong
          ? "font-bold text-[var(--heading)]"
          : "text-[var(--text-secondary)]"
      }`}
    >
      {label}
    </span>
    <span
      className={`text-sm ${
        strong
          ? "text-lg font-bold text-[var(--primary)]"
          : "font-medium text-[var(--heading)]"
      }`}
    >
      {value}
    </span>
  </div>
);

// Format invoice date safely.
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

export default OrderInvoice;





