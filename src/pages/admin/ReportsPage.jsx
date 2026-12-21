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
  ReportTable,
} from "../../components/reports/ReportWidgets";
import useNotifications from "../../hooks/useNotifications";
import useLiveReportData from "../../hooks/useLiveReportData";

const initialFilters = {
  type: "All Reports",
  category: "All Categories",
  payment: "All Methods",
  status: "All Statuses",
  comparison: "Previous Period",
};
const typeTitles = {
  Sales: ["Total Sales"],
  Orders: ["Total Orders"],
  Rentals: ["Total Rentals"],
  Customers: ["Total Customers"],
  Inventory: [],
};
export default function ReportsPage() {
  const navigate = useNavigate();
  const { addNotification } = useNotifications();
  const [period, setPeriod] = useState("30 Days");
  const [filters, setFilters] = useState(initialFilters);
  const live = useLiveReportData(period);
  const updateFilter = (key, value) =>
    setFilters((prev) => ({ ...prev, [key]: value }));
  const resetFilters = () => setFilters({ ...initialFilters });
  const summary = useMemo(() => {
    let list =
      filters.type === "All Reports"
        ? live.summary
        : live.summary.filter((x) =>
            (typeTitles[filters.type] || []).includes(x.title),
          );
    return filters.comparison === "No Comparison"
      ? list.map((x) => ({ ...x, growth: "—", note: "comparison disabled" }))
      : list;
  }, [live.summary, filters.type, filters.comparison]);
  const rows = useMemo(
    () =>
      live.reportTableRows.filter((row) => {
        const type =
          filters.type === "All Reports" ||
          (filters.type === "Sales" && row.type === "Sale") ||
          (filters.type === "Orders" && row.type === "Sale") ||
          (filters.type === "Rentals" && row.type === "Rental");
        const category =
          filters.category === "All Categories" ||
          String(row.category || "")
            .split(", ")
            .includes(filters.category);
        const payment =
          filters.payment === "All Methods" || row.payment === filters.payment;
        const status =
          filters.status === "All Statuses" ||
          String(row.status).toLowerCase() === filters.status.toLowerCase();
        return type && category && payment && status;
      }),
    [live.reportTableRows, filters],
  );
  const show = (types) =>
    filters.type === "All Reports" || types.includes(filters.type);
  const handleExport = (format) => {
    const csvRows = [
      [
        "Reference",
        "Customer",
        "Type",
        "Amount",
        "Status",
        "Date",
        "Category",
        "Payment",
      ],
      ...rows.map((r) => [
        r.id,
        r.customer,
        r.type,
        r.amount,
        r.status,
        r.date,
        r.category,
        r.payment,
      ]),
    ];
    if (String(format).toLowerCase() === "csv") {
      const csv = csvRows
        .map((row) =>
          row
            .map((cell) => `"${String(cell ?? "").replaceAll('"', '""')}"`)
            .join(","),
        )
        .join("\n");
      const blob = new Blob(["\uFEFF" + csv], {
        type: "text/csv;charset=utf-8;",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `smartstock-live-report-${period.toLowerCase().replaceAll(" ", "-")}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    } else window.print();
    addNotification({
      sourceId: `report-export-${period}-${format}-${Date.now()}`,
      type: "system",
      priority: "info",
      title: "Report Exported",
      description: `Your live ${period} report has been exported in ${String(format).toUpperCase()} format.`,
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
      {filters.type !== "Inventory" && <ReportSummary items={summary} />}
      {show(["Sales", "Orders"]) && (
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.35fr_1fr]">
          <SalesOverview period={period} data={live.salesData} />
          <TopSellingDresses
            category={filters.category}
            data={live.topDresses}
          />
        </div>
      )}
      {show(["Sales"]) && (
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
          <SalesByCategory
            category={filters.category}
            data={live.categoryData}
            onCategoryClick={(name) => updateFilter("category", name)}
          />
          <PaymentMethods payment={filters.payment} data={live.paymentData} />
          <RecentActivities
            data={live.recentActivities}
            onViewAll={() => navigate("/admin/reports/activities")}
          />
        </div>
      )}
      {show(["Inventory"]) && (
        <InventoryPerformance data={live.inventoryData} />
      )}
      {show(["Sales", "Rentals"]) && (
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          {show(["Sales"]) && <RevenueAnalysis metrics={live.revenueMetrics} />}
          {show(["Rentals"]) && (
            <RentalPerformance metrics={live.rentalMetrics} />
          )}
        </div>
      )}
      {show(["Customers"]) && (
        <CustomerInsights items={live.customerInsights} />
      )}
      {(filters.type === "All Reports" ||
        ["Sales", "Orders", "Rentals"].includes(filters.type)) && (
        <ReportTable rows={rows} />
      )}
      <p className="pb-2 text-center text-[11px] text-[var(--text-secondary)]">
        SmartStock AI · Report figures are calculated from the Orders, Rentals,
        Customers, and Inventory records saved in this app.
      </p>
    </main>
  );
}
