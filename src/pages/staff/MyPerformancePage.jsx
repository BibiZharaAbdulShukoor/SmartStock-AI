import MyPerformance from "../../components/staff-panel/dashboard/MyPerformance";
import StaffPageHeader from "../../components/staff-panel/common/StaffPageHeader";
import { getSummary } from "../../services/staffService";
export default function MyPerformancePage() {
  const s = getSummary();
  return (
    <>
      <StaffPageHeader
        title="My Performance"
        subtitle="A view of your work activity. Figures shown here use the current demo data."
      />
      <div className="mb-5 grid gap-4 sm:grid-cols-3">
        {[
          { label: "Completed tasks", value: s.completed },
          { label: "Active orders", value: s.orders },
          { label: "Active rentals", value: s.rentals },
        ].map((x) => (
          <div key={x.label} className="card p-5">
            <p className="text-sm text-[var(--text-secondary)]">{x.label}</p>
            <p className="mt-2 text-3xl font-bold">{x.value}</p>
          </div>
        ))}
      </div>
      <MyPerformance />
    </>
  );
}
