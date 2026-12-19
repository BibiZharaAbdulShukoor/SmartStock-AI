import { CalendarDays } from "lucide-react";
import { getStaffProfile } from "../../../services/staffService";
export default function StaffWelcome() {
  const name = getStaffProfile().name.split(" ")[0];
  return (
    <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
      <div>
        <p className="mb-1 text-sm font-medium text-[var(--primary)]">
          STAFF OVERVIEW
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--heading)] sm:text-3xl">
          Welcome back, {name}!
        </h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Here’s your daily work overview.
        </p>
      </div>
      <div className="flex items-center gap-2 self-start rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--heading)] sm:self-auto">
        <CalendarDays size={17} className="text-[var(--primary)]" />
        {new Date().toLocaleDateString("en-US", {
          weekday: "long",
          month: "long",
          day: "numeric",
          year: "numeric",
        })}
      </div>
    </div>
  );
}
