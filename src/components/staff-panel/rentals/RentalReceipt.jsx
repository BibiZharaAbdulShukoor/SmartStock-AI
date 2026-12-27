const formatMoney = (value) =>
  `$${Number(value || 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const formatDate = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
};

export default function RentalReceipt({ rental }) {
  const fee = Number(rental.fee ?? rental.amount ?? 0);
  const deposit = Number(rental.deposit ?? 0);
  const remaining = Math.max(0, fee - deposit);

  return (
    <>
      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex items-center gap-2 rounded-xl bg-[#5f6f5c] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#3f5345]"
      >
        Print Rental Receipt
      </button>

      <style>{`
        @media print {
          @page {
            size: A4;
            margin: 15mm;
          }

          body * {
            visibility: hidden !important;
          }

          .rental-receipt-print,
          .rental-receipt-print * {
            visibility: visible !important;
          }

          .rental-receipt-print {
            display: block !important;
            position: absolute !important;
            inset: 0 auto auto 0 !important;
            width: 100% !important;
            background: #ffffff !important;
            color: #252d27 !important;
          }
        }
      `}</style>

      <div className="rental-receipt-print hidden">
        <div className="mx-auto max-w-3xl bg-white p-8 text-[#252d27]">
          <div className="flex items-start justify-between border-b-2 border-[#5f6f5c] pb-6">
            <div>
              <h1 className="text-2xl font-bold">SmartStock AI</h1>
              <p className="mt-1 text-sm text-gray-600">
                Luxury Bridal & Evening Wear
              </p>
            </div>
            <div className="text-right">
              <h2 className="text-xl font-bold tracking-wide">RENTAL RECEIPT</h2>
              <p className="mt-2 text-sm">
                Receipt No: #{rental.id || rental.rentalId || "—"}
              </p>
              <p className="mt-1 text-sm">
                Issued: {formatDate(rental.createdAt || rental.reservationDate)}
              </p>
            </div>
          </div>

          <section className="mt-8 grid grid-cols-2 gap-6">
            <div>
              <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-[#5f6f5c]">
                Customer
              </h3>
              <p className="font-semibold">{rental.customer || rental.customerName || "Unknown customer"}</p>
            </div>
            <div>
              <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-[#5f6f5c]">
                Rental Status
              </h3>
              <p className="font-semibold">{rental.status || "—"}</p>
              <p className="mt-1 text-sm text-gray-600">
                Payment: {rental.payment || rental.paymentStatus || "—"}
              </p>
            </div>
          </section>

          <section className="mt-8">
            <h3 className="mb-3 border-b border-gray-200 pb-2 font-bold">
              Rental Information
            </h3>
            <table className="w-full text-sm">
              <tbody>
                <tr>
                  <td className="py-2 text-gray-600">Dress</td>
                  <td className="py-2 text-right font-semibold">{rental.dress || rental.dressName || "—"}</td>
                </tr>
                <tr>
                  <td className="py-2 text-gray-600">Size</td>
                  <td className="py-2 text-right">{rental.size || "—"}</td>
                </tr>
                <tr>
                  <td className="py-2 text-gray-600">Color</td>
                  <td className="py-2 text-right">{rental.color || "—"}</td>
                </tr>
                <tr>
                  <td className="py-2 text-gray-600">Quantity</td>
                  <td className="py-2 text-right">{rental.quantity ?? "—"}</td>
                </tr>
                <tr>
                  <td className="py-2 text-gray-600">Reservation Date</td>
                  <td className="py-2 text-right">{formatDate(rental.reservationDate)}</td>
                </tr>
                <tr>
                  <td className="py-2 text-gray-600">Pickup Date</td>
                  <td className="py-2 text-right">{formatDate(rental.pickupDate)}</td>
                </tr>
                <tr>
                  <td className="py-2 text-gray-600">Return Date</td>
                  <td className="py-2 text-right">{formatDate(rental.returnDate)}</td>
                </tr>
                <tr>
                  <td className="py-2 text-gray-600">Duration</td>
                  <td className="py-2 text-right">
                    {rental.duration != null ? `${rental.duration} days` : "—"}
                  </td>
                </tr>
              </tbody>
            </table>
          </section>

          <section className="mt-8 rounded-xl border border-gray-200 p-5">
            <h3 className="mb-4 font-bold">Payment Summary</h3>
            <div className="flex justify-between py-2 text-sm">
              <span>Total Rental Fee</span>
              <span className="font-semibold">{formatMoney(fee)}</span>
            </div>
            <div className="flex justify-between py-2 text-sm">
              <span>Deposit (30%)</span>
              <span className="font-semibold">{formatMoney(deposit)}</span>
            </div>
            <div className="mt-2 flex justify-between border-t border-gray-200 pt-4 font-bold">
              <span>Remaining Balance</span>
              <span>{formatMoney(remaining)}</span>
            </div>
          </section>

          <div className="mt-10 border-t border-gray-200 pt-5 text-center text-sm text-gray-600">
            <p className="font-semibold text-[#5f6f5c]">
              Thank you for choosing SmartStock AI.
            </p>
            <p className="mt-1">Please keep this receipt for your records.</p>
          </div>
        </div>
      </div>
    </>
  );
}
