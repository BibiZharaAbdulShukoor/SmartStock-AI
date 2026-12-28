import { useEffect, useState } from "react";
import { Bell, CheckCheck } from "lucide-react";
import {
  getNotifications,
  markAllNotificationsRead,
  markNotificationRead,
} from "../../services/staffService";
import StaffPageHeader from "../../components/staff-panel/common/StaffPageHeader";
export default function MyNotificationsPage() {
  const [rows, setRows] = useState(getNotifications());
  const refresh = () => setRows(getNotifications());
  useEffect(() => {
    window.addEventListener("smartstock-staff-updated", refresh);
    return () =>
      window.removeEventListener("smartstock-staff-updated", refresh);
  }, []);
  return (
    <>
      <StaffPageHeader
        title={<span className="inline-flex items-center gap-3"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e9ede5] text-[#5f6f5c]"><Bell size={22} /></span><span>Notifications</span></span>}
        subtitle="Updates and reminders related to your assigned work."
        action={
          <button
            onClick={() => {
              markAllNotificationsRead();
              refresh();
            }}
            className="flex items-center gap-2 rounded-xl border border-[var(--border)] px-3 py-2 text-xs font-semibold"
          >
            <CheckCheck size={15} /> Mark all as read
          </button>
        }
      />
      <div className="space-y-3">
        {rows.map((n) => (
          <button
            key={n.id}
            onClick={() => {
              markNotificationRead(n.id);
              refresh();
            }}
            className={`card flex w-full items-start gap-3 p-4 text-left ${n.read ? "opacity-75" : "border-l-4 border-l-[var(--primary)]"}`}
          >
            <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--light-beige)] text-[var(--primary)]">
              <Bell size={18} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold">{n.title}</p>
                <span className="text-xs text-[var(--text-secondary)]">
                  {n.time}
                </span>
              </div>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                {n.message}
              </p>
              {!n.read && (
                <span className="mt-2 inline-block text-[11px] font-semibold text-[var(--primary)]">
                  NEW · Tap to mark as read
                </span>
              )}
            </div>
          </button>
        ))}
      </div>
    </>
  );
}
