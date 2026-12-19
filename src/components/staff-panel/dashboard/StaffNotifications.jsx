import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { Bell, ArrowRight } from "lucide-react";
import { getNotifications } from "../../../services/staffService";
export default function StaffNotifications() {
  const [rows, setRows] = useState(getNotifications().slice(0, 3));
  useEffect(() => {
    const f = () => setRows(getNotifications().slice(0, 3));
    window.addEventListener("smartstock-staff-updated", f);
    return () => window.removeEventListener("smartstock-staff-updated", f);
  }, []);
  return (
    <section className="card p-5">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bell size={18} className="text-[var(--primary)]" />
          <h2 className="font-bold text-[var(--heading)]">Notifications</h2>
        </div>
        <Link
          to="/staff/notifications"
          className="flex items-center gap-1 text-xs font-semibold text-[var(--primary)]"
        >
          View all <ArrowRight size={14} />
        </Link>
      </div>
      <div className="space-y-3">
        {rows.map((n) => (
          <div
            key={n.id}
            className={`rounded-xl p-3 ${n.read ? "bg-[var(--background)]" : "bg-[var(--light-beige)]"}`}
          >
            <p className="text-sm font-semibold text-[var(--heading)]">
              {n.title}
            </p>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              {n.message}
            </p>
            <p className="mt-2 text-[11px] text-[var(--text-secondary)]">
              {n.time}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
