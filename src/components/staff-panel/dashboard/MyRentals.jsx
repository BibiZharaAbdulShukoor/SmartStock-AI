import { Link } from "react-router-dom";
import { useCallback, useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { getRentals } from "../../../services/staffService";
import StatusBadge from "../common/StatusBadge";

const getDress = (rental) =>
  rental.dressName || rental.dress?.name || rental.dress || "Dress";
const getCustomer = (rental) =>
  rental.customerName ||
  rental.customer?.name ||
  rental.customer ||
  "Unknown customer";
const getPickup = (rental) =>
  rental.pickupDate || rental.startDate || rental.rentalStartDate || "—";

export default function MyRentals() {
  const [rows, setRows] = useState(() => getRentals().slice(0, 3));

  const refresh = useCallback(() => {
    setRows(getRentals().slice(0, 3));
  }, []);

  useEffect(() => {
    const events = [
      "smartstock-staff-updated",
      "smartstock:data-updated",
      "storage",
    ];
    events.forEach((event) => window.addEventListener(event, refresh));
    return () =>
      events.forEach((event) => window.removeEventListener(event, refresh));
  }, [refresh]);

  return (
    <section className="card p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-bold text-[var(--heading)]">My Rentals</h2>
        <Link
          to="/staff/rentals"
          className="flex items-center gap-1 text-xs font-semibold text-[var(--primary)]"
        >
          View all <ArrowRight size={14} />
        </Link>
      </div>
      <div className="space-y-4">
        {rows.length > 0 ? (
          rows.map((rental, index) => (
            <div
              key={rental.id || index}
              className="flex items-start justify-between gap-3 border-b border-[var(--border)] pb-3 last:border-0 last:pb-0"
            >
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[var(--heading)]">
                  {getDress(rental)}
                </p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  {getCustomer(rental)} · #{rental.id || "—"}
                </p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Pickup: {getPickup(rental)}
                </p>
              </div>
              <StatusBadge status={rental.status || "Pending"} />
            </div>
          ))
        ) : (
          <p className="py-6 text-center text-sm text-[var(--text-secondary)]">
            No rentals are currently assigned to you.
          </p>
        )}
      </div>
    </section>
  );
}
