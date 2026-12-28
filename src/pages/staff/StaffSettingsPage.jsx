import { useState } from "react";
import StaffPageHeader from "../../components/staff-panel/common/StaffPageHeader";
import { Settings2 } from "lucide-react";
export default function StaffSettingsPage() {
  const [email, setEmail] = useState(true);
  const [task, setTask] = useState(true);
  const [compact, setCompact] = useState(false);
  return (
    <>
      <StaffPageHeader
        title={<span className="inline-flex items-center gap-3"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e9ede5] text-[#5f6f5c]"><Settings2 size={22} /></span><span>Settings</span></span>}
        subtitle="Personal preferences for your Staff Panel."
      />
      <div className="card max-w-2xl divide-y divide-[var(--border)] p-5">
        {[
          {
            title: "Email notifications",
            desc: "Receive work-related notification reminders.",
            value: email,
            set: setEmail,
          },
          {
            title: "Task reminders",
            desc: "Show reminders for tasks approaching their due date.",
            value: task,
            set: setTask,
          },
          {
            title: "Compact layout",
            desc: "Use a more compact view for dashboard lists.",
            value: compact,
            set: setCompact,
          },
        ].map((x) => (
          <div
            key={x.title}
            className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
          >
            <div>
              <p className="text-sm font-semibold">{x.title}</p>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                {x.desc}
              </p>
            </div>
            <button
              type="button"
              onClick={() => x.set(!x.value)}
              aria-pressed={x.value}
              className={`relative h-6 w-11 rounded-full transition ${x.value ? "bg-[var(--primary)]" : "bg-slate-300"}`}
            >
              <span
                className={`absolute top-1 size-4 rounded-full bg-white transition ${x.value ? "left-6" : "left-1"}`}
              />
            </button>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-[var(--text-secondary)]">
        These UI preferences are currently session-only and are not saved to the
        staff data store.
      </p>
    </>
  );
}
