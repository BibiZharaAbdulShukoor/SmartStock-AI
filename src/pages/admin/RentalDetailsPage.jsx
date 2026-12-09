import { useParams, Link } from "react-router-dom";
import { rentals } from "../../data/rentals";
import { panel, light, statusColor } from "../../components/rentals/RentalUI";

export default function RentalDetailsPage() {
  const { id } = useParams();
  const r = rentals.find((x) => String(x.id) === id);

  if (!r)
    return (
      <div className={`${panel} !bg-[var(--surface)] p-8`}>
        <span className="text-[var(--heading)]">Reservation not found.</span>{" "}
        <Link to="/admin/rentals" className="text-[var(--primary)] underline">
          Back
        </Link>
      </div>
    );

  const items = [
    ["Reservation Date", r.reservationDate],
    ["Pickup Date", r.pickupDate],
    ["Expected Return", r.returnDate],
    ["Duration", r.duration + " days"],
    ["Rental Fee", "$" + r.fee],
    ["Deposit", "$" + r.deposit],
    ["Payment", r.payment],
    ["Status", r.status],
  ];

  return (
    <div className="space-y-5">
      <div className="flex justify-between">
        <div>
          <h1 className="font-serif text-3xl font-bold text-[var(--heading)]">
            Reservation Details
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">{r.id}</p>
        </div>

        <Link to="/admin/rentals" className={light}>
          Back to Rentals
        </Link>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <section
          className={`${panel} !bg-[var(--surface)] !backdrop-blur-none p-5`}
        >
          <img
            src={r.image}
            alt={r.dress}
            className="h-64 w-full rounded-xl object-cover"
          />

          <h2 className="mt-4 font-serif text-2xl font-bold text-[var(--heading)]">
            {r.dress}
          </h2>

          <div className="mt-4 flex items-center gap-3">
            <img src={r.avatar} className="h-12 w-12 rounded-full" alt="" />

            <div>
              <b className="text-[var(--heading)]">{r.customer}</b>
              <p className="text-xs text-[var(--text-secondary)]">{r.phone}</p>
            </div>
          </div>
        </section>

        <section
          className={`${panel} !bg-[var(--surface)] !backdrop-blur-none p-5`}
        >
          <h2 className="mb-4 font-serif text-xl font-bold text-[var(--heading)]">
            Rental Information
          </h2>

          <div className="grid grid-cols-2 gap-4">
            {items.map(([k, v]) => (
              <div key={k} className="border-b border-[var(--border)] pb-3">
                <p className="text-xs text-[var(--text-secondary)]">{k}</p>

                <p className="mt-1 font-semibold text-[var(--heading)]">
                  {k === "Status" ? (
                    <span
                      className={`rounded-full px-3 py-1 text-xs ${statusColor(v)}`}
                    >
                      {v}
                    </span>
                  ) : (
                    v
                  )}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-xl border border-[var(--border)] bg-[var(--light-beige)] p-4">
            <b className="text-[var(--heading)]">Notes</b>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              {r.notes || "No additional notes."}
            </p>
          </div>

          <div className="mt-5 flex justify-between border-t border-[var(--border)] pt-4 text-[var(--heading)]">
            <span>Fee + refundable deposit</span>
            <b>${(Number(r.fee) + Number(r.deposit)).toFixed(2)}</b>
          </div>
        </section>
      </div>
    </div>
  );
}
