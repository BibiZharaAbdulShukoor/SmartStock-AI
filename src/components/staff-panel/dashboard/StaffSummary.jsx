import { useEffect, useState } from "react";
import {
  ClipboardList,
  ShoppingBag,
  CalendarDays,
  CheckCircle2,
} from "lucide-react";
import { getSummary } from "../../../services/staffService";
const items = [
  {
    key: "tasks",
    label: "My Tasks",
    sub: "Tasks assigned to you",
    icon: ClipboardList,
  },
  {
    key: "orders",
    label: "My Orders",
    sub: "Orders to take care of",
    icon: ShoppingBag,
  },
  {
    key: "rentals",
    label: "My Rentals",
    sub: "Active rental records",
    icon: CalendarDays,
  },
  {
    key: "completed",
    label: "Completed Tasks",
    sub: "Tasks completed",
    icon: CheckCircle2,
  },
];
export default function StaffSummary() {
  const [data, setData] = useState(getSummary());
  useEffect(() => {
    const fn = () => setData(getSummary());
    window.addEventListener("smartstock-staff-updated", fn);
    return () => window.removeEventListener("smartstock-staff-updated", fn);
  }, []);
  return (
    <div className="mb-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map(({ key, label, sub, icon: Icon }) => (
        <div key={key} className="card flex items-center gap-4 p-5">
          <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-[var(--light-beige)] text-[var(--primary)]">
            <Icon size={22} />
          </div>
          <div className="min-w-0">
            <p className="text-sm text-[var(--text-secondary)]">{label}</p>
            <p className="mt-0.5 text-2xl font-bold text-[var(--heading)]">
              {data[key]}
            </p>
            <p className="mt-1 truncate text-xs text-[var(--text-secondary)]">
              {sub}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
