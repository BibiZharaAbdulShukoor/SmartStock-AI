import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ReportHeader,
  ReportFilters,
  ReportSummary,
  SalesOverview,
  TopSellingDresses,
  SalesByCategory,
  PaymentMethods,
  RecentActivities,
  InventoryPerformance,
  RevenueAnalysis,
  CustomerInsights,
  RentalPerformance,
} from "../../components/reports/ReportWidgets";
import { exportReport } from "../../components/reports/ReportExport";
import { summaryByPeriod } from "../../data/reportData";
import useNotifications from "../../hooks/useNotifications";

const initialFilters = {
  type: "All Reports",
  category: "All Categories",
  payment: "All Methods",
  status: "All Statuses",
  comparison: "Previous Period",
};

export default function ReportsPage() {
  const navigate = useNavigate();
  const { addNotification } = useNotifications();

  const [period, setPeriod] = useState("30 Days");
  const [filters, setFilters] = useState(initialFilters);

  const summary = useMemo(() => summaryByPeriod[period], [period]);

  const updateFilter = (key, value) =>
    setFilters((current) => ({
      ...current,
      [key]: value,
    }));

  const resetFilters = () => setFilters(initialFilters);

  const handleExport = (format) => {
    // Export report
    exportReport(format, period);

    // Add notification
    addNotification({
      sourceId: `report-export-${period}-${format}-${Date.now()}`,
      type: "system",
      priority: "info",
      title: "Report Exported",
      description: `Your ${period} report has been exported successfully in ${String(format).toUpperCase()} format.`,
      createdAt: new Date().toISOString(),
      target: "/admin/reports",
      icon: "file-chart-column",
    });
  };

  return (
    <main className="min-h-screen space-y-5 p-4 text-[var(--heading)] sm:p-6 lg:p-7 print:bg-white print:p-0">
      <ReportHeader
        period={period}
        onPeriodChange={setPeriod}
        onExport={handleExport}
      />

      <ReportFilters
        filters={filters}
        onChange={updateFilter}
        onReset={resetFilters}
      />

      <ReportSummary items={summary} />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.35fr_1fr]">
        <SalesOverview period={period} />
        <TopSellingDresses />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <SalesByCategory
          onCategoryClick={(name) => updateFilter("category", name)}
        />

        <PaymentMethods />

        <RecentActivities
          onViewAll={() => navigate("/admin/reports/activities")}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <InventoryPerformance />
        <RevenueAnalysis />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <CustomerInsights />
        <RentalPerformance />
      </div>

      <p className="pb-2 text-center text-[11px] text-[var(--text-secondary)]">
        SmartStock AI · Reports use illustrative sample values until connected
        to live system data.
      </p>
    </main>
  );
}
