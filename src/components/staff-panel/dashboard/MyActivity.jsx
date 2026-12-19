import { useEffect, useState } from "react";
import {
  Activity,
  ShoppingBag,
  CalendarDays,
  Users,
  ClipboardList,
} from "lucide-react";
import { getActivity } from "../../../services/staffService";
const icons = {
  order: ShoppingBag,
  rental: CalendarDays,
  customer: Users,
  task: ClipboardList,
};
export default function MyActivity() {
  const [rows, setRows] = useState(getActivity().slice(0, 5));
  useEffect(() => {
    const f = () => setRows(getActivity().slice(0, 5));
    window.addEventListener("smartstock-staff-updated", f);
    return () => window.removeEventListener("smartstock-staff-updated", f);
  }, []);
  return (
    <section className="card p-5">
      <div className="mb-4 flex items-center gap-2">
        <Activity size={18} className="text-[var(--primary)]" />
        <h2 className="font-bold text-[var(--heading)]">My Activity</h2>
      </div>
      <div className="space-y-4">
        {rows.map((a) => {
          const Icon = icons[a.type] || Activity;
          return (
            <div key={a.id} className="flex gap-3">
              <div className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--light-beige)] text-[var(--primary)]">
                <Icon size={16} />
              </div>
              <div>
                <p className="text-sm text-[var(--heading)]">{a.text}</p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  {a.time}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
