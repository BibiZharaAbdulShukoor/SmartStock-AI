import StaffWelcome from "../../components/staff-panel/dashboard/StaffWelcome";
import StaffSummary from "../../components/staff-panel/dashboard/StaffSummary";
import MyTasks from "../../components/staff-panel/dashboard/MyTasks";
import MyOrders from "../../components/staff-panel/dashboard/MyOrders";
import MyRentals from "../../components/staff-panel/dashboard/MyRentals";
import MyActivity from "../../components/staff-panel/dashboard/MyActivity";
import StaffNotifications from "../../components/staff-panel/dashboard/StaffNotifications";
import MyPerformance from "../../components/staff-panel/dashboard/MyPerformance";
import StaffQuickActions from "../../components/staff-panel/dashboard/StaffQuickActions";
export default function StaffDashboard() {
  return (
    <>
      <StaffWelcome />
      <StaffSummary />
      <div className="grid gap-5 xl:grid-cols-[1.45fr_1fr]">
        <div className="space-y-5">
          <MyTasks />
          <MyOrders />
          <MyRentals />
        </div>
        <div className="space-y-5">
          <StaffQuickActions />
          <StaffNotifications />
          <MyActivity />
        </div>
      </div>
      <div className="mt-5">
        <MyPerformance />
      </div>
    </>
  );
}
