import MyPerformance from "../../components/staff-panel/dashboard/MyPerformance";
import StaffPageHeader from "../../components/staff-panel/common/StaffPageHeader";
import { getSummary } from "../../services/staffService";
import {
  ChartNoAxesCombined,
  ClipboardCheck,
  PackageCheck,
  CalendarCheck,
} from "lucide-react";

export default function MyPerformancePage() {
  const s = getSummary();

  const stats = [
    {
      label: "Completed tasks",
      value: s.completed,
      hint: "Tasks completed",
      icon: <ClipboardCheck size={24} />,
    },
    {
      label: "Active orders",
      value: s.orders,
      hint: "Orders in progress",
      icon: <PackageCheck size={24} />,
    },
    {
      label: "Active rentals",
      value: s.rentals,
      hint: "Rentals in progress",
      icon: <CalendarCheck size={24} />,
    },
  ];

  return (
    <>
      <StaffPageHeader
        title={
          <span className="inline-flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e9ede5] text-[#5f6f5c]">
              <ChartNoAxesCombined size={22} />
            </span>
            <span>My Performance</span>
          </span>
        }
        subtitle="A view of your work activity. Figures shown here use the current demo data."
      />

      <div className="mb-5 grid gap-4 sm:grid-cols-3">
        {stats.map((item) => (
          <div
            key={item.label}
            className="card flex min-h-[112px] items-center justify-start gap-3 p-4 transition-all duration-200 hover:-translate-y-1 hover:shadow-md sm:p-5"
          >
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#e9ede5] text-[#5f6f5c]">
              {item.icon}
            </div>

            <div className="min-w-0 flex-1 text-left">
              <p className="text-xs font-medium text-[var(--text-secondary)]">
                {item.label}
              </p>
              <p className="mt-1 text-2xl font-bold text-[var(--heading)]">
                {item.value}
              </p>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                {item.hint}
              </p>
            </div>
          </div>
        ))}
      </div>

      <MyPerformance />
    </>
  );
}