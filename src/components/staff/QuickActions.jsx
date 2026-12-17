import { ShieldCheck, Clock3, Download } from "lucide-react";

import { Link } from "react-router-dom";
import StaffReport from "./StaffReport";

export default function QuickActions({ staff }) {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm">
      <h3 className="mb-4 flex items-center gap-2 font-serif text-lg font-bold text-[var(--heading)]">
        <ShieldCheck size={21} className="text-[var(--primary)]" />
        Quick Actions
      </h3>

      <div className="space-y-2">
        <Link
          to="/admin/staff/permissions"
          className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-xs font-semibold text-[var(--heading)] transition hover:bg-[var(--light-beige)]"
        >
          <ShieldCheck size={17} className="text-[var(--primary)]" />
          Manage Permissions
        </Link>

        <Link
          to="/admin/staff/activity"
          className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-xs font-semibold text-[var(--heading)] transition hover:bg-[var(--light-beige)]"
        >
          <Clock3 size={17} className="text-[var(--primary)]" />
          View Activity Logs
        </Link>

        <StaffReport staff={staff} />
      </div>

      <div className="pointer-events-none absolute -bottom-4 -right-3 text-[var(--soft-gold)] opacity-40">
        <Download size={85} />
      </div>
    </section>
  );
}
