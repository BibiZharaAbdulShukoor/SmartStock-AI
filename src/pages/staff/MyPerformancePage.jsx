import { useCallback, useEffect, useMemo, useState } from "react";
import { ChartNoAxesCombined } from "lucide-react";

import StaffPageHeader from "../../components/staff-panel/common/StaffPageHeader";
import PerformanceOverview from "../../components/staff-panel/performance/PerformanceOverview";
import PerformanceFilters from "../../components/staff-panel/performance/PerformanceFilters";
import PerformanceChart from "../../components/staff-panel/performance/PerformanceChart";
import PerformanceActivity from "../../components/staff-panel/performance/PerformanceActivity";
import TaskPerformance from "../../components/staff-panel/performance/TaskPerformance";
import OrderPerformance from "../../components/staff-panel/performance/OrderPerformance";
import RentalPerformance from "../../components/staff-panel/performance/RentalPerformance";
import PerformanceEmptyState from "../../components/staff-panel/performance/PerformanceEmptyState";
import { getStaffPerformance } from "../../services/staffPerformanceService";

export default function MyPerformancePage() {
  const [range, setRange] = useState("180");
  const [refreshKey, setRefreshKey] = useState(0);

  const refresh = useCallback(() => {
    setRefreshKey((value) => value + 1);
  }, []);

  useEffect(() => {
    const events = [
      "smartstock-staff-updated",
      "smartstock-orders-updated",
      "smartstock:data-updated",
      "storage",
    ];

    events.forEach((event) => window.addEventListener(event, refresh));

    return () => {
      events.forEach((event) => window.removeEventListener(event, refresh));
    };
  }, [refresh]);

  const dateRange = useMemo(() => {
    if (range === "all") {
      return { startDate: null, endDate: null };
    }

    const end = new Date();
    const start = new Date();
    start.setDate(start.getDate() - Number(range));

    return {
      startDate: start.toISOString(),
      endDate: end.toISOString(),
    };
  }, [range]);

  const performance = useMemo(
    () => getStaffPerformance(dateRange),
    [dateRange, refreshKey],
  );

  const { metrics, activity, monthly, staff } = performance;

  return (
    <div className="space-y-4">
      <StaffPageHeader
        title={
          <span className="inline-flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e9ede5] text-[#5f6f5c]">
              <ChartNoAxesCombined size={20} />
            </span>
            <span>My Performance</span>
          </span>
        }
        subtitle="A simple overview of your work and progress."
      />

      <PerformanceFilters range={range} onChange={setRange} />

      {!staff ? (
        <PerformanceEmptyState />
      ) : (
        <>
          <PerformanceOverview metrics={metrics} />

          <PerformanceChart data={monthly} />

          <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
            <TaskPerformance tasks={performance.tasks} metrics={metrics} />
            <OrderPerformance orders={performance.orders} metrics={metrics} />
            <RentalPerformance rentals={performance.rentals} metrics={metrics} />
          </div>

          <PerformanceActivity activity={activity} />
        </>
      )}
    </div>
  );
}

