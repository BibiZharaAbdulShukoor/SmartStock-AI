import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { getRentals } from "../../../services/staffService";
import StatusBadge from "../common/StatusBadge";
export default function MyRentals() {
  const [rows, setRows] = useState(getRentals().slice(0, 3));
  useEffect(() => {
    const f = () => setRows(getRentals().slice(0, 3));
    window.addEventListener("smartstock-staff-updated", f);
    return () => window.removeEventListener("smartstock-staff-updated", f);
  }, []);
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
        {rows.map((r) => (
          <div
            key={r.id}
            className="flex items-start justify-between gap-3 border-b border-[var(--border)] pb-3 last:border-0 last:pb-0"
          >
            <div>
              <p className="text-sm font-semibold text-[var(--heading)]">
                {r.dress}
              </p>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                {r.customer} · #{r.id}
              </p>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Pickup: {r.pickupDate}
              </p>
            </div>
            <StatusBadge status={r.status} />
          </div>
        ))}
      </div>
    </section>
  );
}
