import { useCallback, useEffect, useState } from "react";

import {
  Shirt,
  CheckCircle2,
  CalendarDays,
  AlertTriangle,
  Users,
  DollarSign,
  RefreshCw,
  ChevronDown,
  Check,
} from "lucide-react";

import StatCard from "../../components/dashboard/StatCard";
import SalesOverview from "../../components/dashboard/SalesOverview";
import BestSellingDresses from "../../components/dashboard/BestSellingDresses";
import InventorySummary from "../../components/dashboard/InventorySummary";
import LowStockProducts from "../../components/dashboard/LowStockProducts";
import RecentRentals from "../../components/dashboard/RecentRentals";
import RecentActivity from "../../components/dashboard/RecentActivity";

import {
  getDashboardData,
  formatCurrency,
} from "../../services/dashboard/dashboardService";

// Format date as YYYY-MM-DD using local time
function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

// Get date range for presets
function getDateRange(option) {
  const today = new Date();
  const endDate = formatDate(today);

  const start = new Date(today);
  start.setHours(0, 0, 0, 0);

  switch (option) {
    case "Today":
      break;

    case "Yesterday":
      start.setDate(start.getDate() - 1);
      return {
        startDate: formatDate(start),
        endDate: formatDate(start),
      };

    case "Last 7 Days":
      start.setDate(start.getDate() - 6);
      break;

    case "Last 30 Days":
      start.setDate(start.getDate() - 29);
      break;

    case "Last 90 Days":
      start.setDate(start.getDate() - 89);
      break;

    case "This Month":
      start.setDate(1);
      break;

    case "Last Month":
      start.setDate(1);
      start.setMonth(start.getMonth() - 1);

      const lastDay = new Date(today.getFullYear(), today.getMonth(), 0);

      return {
        startDate: formatDate(start),
        endDate: formatDate(lastDay),
      };

    default:
      start.setDate(start.getDate() - 29);
  }

  return {
    startDate: formatDate(start),
    endDate,
  };
}

const dateOptions = [
  "Today",
  "Yesterday",
  "Last 7 Days",
  "Last 30 Days",
  "Last 90 Days",
  "This Month",
  "Last Month",
  "Custom Range",
];

function AdminDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  const [selectedOption, setSelectedOption] = useState("Last 30 Days");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [customOpen, setCustomOpen] = useState(false);

  const [dateRange, setDateRange] = useState(() =>
    getDateRange("Last 30 Days"),
  );

  const [customStart, setCustomStart] = useState(dateRange.startDate);
  const [customEnd, setCustomEnd] = useState(dateRange.endDate);

  // Load dashboard data
  const loadDashboard = useCallback(() => {
    setDashboard(getDashboardData(dateRange));
    setLoading(false);
  }, [dateRange]);

  // Update dashboard automatically
  useEffect(() => {
    loadDashboard();

    window.addEventListener("storage", loadDashboard);
    window.addEventListener("smartstock:data-updated", loadDashboard);
    window.addEventListener("smartstock:inventory-updated", loadDashboard);
    window.addEventListener("smartstock-orders-updated", loadDashboard);

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") loadDashboard();
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("focus", loadDashboard);

    return () => {
      window.removeEventListener("storage", loadDashboard);
      window.removeEventListener("smartstock:data-updated", loadDashboard);
      window.removeEventListener("smartstock:inventory-updated", loadDashboard);
      window.removeEventListener("smartstock-orders-updated", loadDashboard);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("focus", loadDashboard);
    };
  }, [loadDashboard]);

  // Handle preset selection
  const handleDateOption = (option) => {
    setSelectedOption(option);
    setDropdownOpen(false);

    if (option === "Custom Range") {
      setCustomOpen(true);
      return;
    }

    setCustomOpen(false);
    setDateRange(getDateRange(option));
  };

  // Apply custom date range
  const applyCustomRange = () => {
    if (!customStart || !customEnd) return;

    if (customStart > customEnd) {
      alert("Start date cannot be after end date.");
      return;
    }

    setDateRange({
      startDate: customStart,
      endDate: customEnd,
    });

    setSelectedOption("Custom Range");
    setCustomOpen(false);
  };

  if (loading || !dashboard) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <RefreshCw
          size={28}
          className="animate-spin"
          style={{ color: "var(--primary)" }}
        />
      </div>
    );
  }

  const { stats } = dashboard;

  // Statistics Cards
  const statCards = [
    {
      title: "Total Products",
      value: stats.totalDresses.toLocaleString(),
      description: "Total dress quantities",
      icon: Shirt,
      to: "/admin/dresses",
      iconColor: "text-[#B98A3D]",
      iconBg: "bg-[#F7EBD3]",
    },
    {
      title: "Available Dresses",
      value: stats.availableDresses.toLocaleString(),
      description: "Ready for rental",
      icon: CheckCircle2,
      to: "/admin/inventory",
      iconColor: "text-[#B98A3D]",
      iconBg: "bg-[#F7EBD3]",
    },
    {
      title: "Low Stock",
      value: stats.lowStock.toLocaleString(),
      description: "Products needing attention",
      icon: AlertTriangle,
      to: "/admin/inventory",
      iconColor: "text-[#B98A3D]",
      iconBg: "bg-[#F7EBD3]",
    },
    {
      title: "Active Rentals",
      value: stats.activeRentals.toLocaleString(),
      description: "Currently rented",
      icon: CalendarDays,
      to: "/admin/rentals",
      iconColor: "text-[#B98A3D]",
      iconBg: "bg-[#F7EBD3]",
    },
    {
      title: "Total Sales",
      value: formatCurrency(stats.totalRevenue),
      description: "Recorded order revenue",
      icon: DollarSign,
      to: "/admin/orders",
      iconColor: "text-[#B98A3D]",
      iconBg: "bg-[#F7EBD3]",
    },
    {
      title: "Total Customers",
      value: stats.totalCustomers.toLocaleString(),
      description: "Registered customers",
      icon: Users,
      to: "/admin/customers",
      iconColor: "text-[#B98A3D]",
      iconBg: "bg-[#F7EBD3]",
    },
  ];

  return (
    <div
      className="relative w-full min-w-0 space-y-4 transition-colors duration-300"
      style={{ color: "var(--heading)" }}
    >
      {/* Dashboard Heading */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1
            className="font-serif text-3xl font-bold tracking-tight sm:text-[34px]"
            style={{ color: "var(--heading)" }}
          >
            Dashboard Overview
          </h1>

          <p
            className="mt-1 text-[13px]"
            style={{ color: "var(--text-secondary)" }}
          >
            Welcome back! Here's what's happening with your boutique today.
          </p>
        </div>

        {/* Date Filter */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex h-10 items-center gap-3 rounded-xl border px-3.5 text-xs font-medium shadow-sm transition-colors duration-300"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border)",
              color: "var(--heading)",
            }}
          >
            <CalendarDays size={15} style={{ color: "var(--primary)" }} />

            <span>{selectedOption}</span>

            <ChevronDown
              size={14}
              className={`transition-transform ${
                dropdownOpen ? "rotate-180" : ""
              }`}
              style={{ color: "var(--text-secondary)" }}
            />
          </button>

          {/* Dropdown Menu */}
          {dropdownOpen && (
            <div
              className="absolute right-0 top-12 z-40 w-[190px] overflow-hidden rounded-xl border p-1.5 shadow-xl"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border)",
                boxShadow: "var(--shadow)",
              }}
            >
              {dateOptions.map((option) => {
                const isSelected = selectedOption === option;

                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleDateOption(option)}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-xs transition-colors duration-200"
                    style={{
                      backgroundColor: isSelected
                        ? "var(--light-beige)"
                        : "transparent",
                      color: isSelected ? "var(--primary)" : "var(--heading)",
                      fontWeight: isSelected ? 600 : 400,
                    }}
                  >
                    <span>{option}</span>

                    {isSelected && (
                      <Check size={14} style={{ color: "var(--primary)" }} />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* Custom Date Range */}
          {customOpen && (
            <div
              className="absolute right-0 top-12 z-50 w-[290px] rounded-xl border p-4 shadow-xl"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border)",
                boxShadow: "var(--shadow)",
              }}
            >
              <h3
                className="mb-3 text-sm font-semibold"
                style={{ color: "var(--heading)" }}
              >
                Custom Date Range
              </h3>

              <div className="space-y-3">
                {/* Start Date */}
                <div>
                  <label
                    className="mb-1.5 block text-xs font-medium"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Start Date
                  </label>

                  <input
                    type="date"
                    value={customStart}
                    max={customEnd}
                    onChange={(e) => setCustomStart(e.target.value)}
                    className="h-10 w-full rounded-lg border px-3 text-xs outline-none transition-colors"
                    style={{
                      backgroundColor: "var(--background)",
                      borderColor: "var(--border)",
                      color: "var(--heading)",
                      colorScheme: "var(--color-scheme)",
                    }}
                  />
                </div>

                {/* End Date */}
                <div>
                  <label
                    className="mb-1.5 block text-xs font-medium"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    End Date
                  </label>

                  <input
                    type="date"
                    value={customEnd}
                    min={customStart}
                    max={formatDate(new Date())}
                    onChange={(e) => setCustomEnd(e.target.value)}
                    className="h-10 w-full rounded-lg border px-3 text-xs outline-none transition-colors"
                    style={{
                      backgroundColor: "var(--background)",
                      borderColor: "var(--border)",
                      color: "var(--heading)",
                    }}
                  />
                </div>

                {/* Buttons */}
                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setCustomOpen(false)}
                    className="rounded-lg px-3 py-2 text-xs font-medium transition-colors"
                    style={{
                      color: "var(--text-secondary)",
                    }}
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    onClick={applyCustomRange}
                    className="rounded-lg px-4 py-2 text-xs font-semibold text-white transition-colors"
                    style={{
                      backgroundColor: "var(--primary)",
                    }}
                  >
                    Apply
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Statistics Cards */}
      <section className="w-full">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {statCards.map((card) => (
            <StatCard key={card.title} {...card} />
          ))}
        </div>
      </section>

      {/* Sales Overview + Best Selling Dresses */}
      <section className="grid w-full grid-cols-1 items-stretch gap-4 xl:grid-cols-[1.6fr_1fr]">
        <SalesOverview
          data={dashboard.monthlyRevenueData}
          totalRevenue={stats.totalRevenue}
          monthlyRevenue={stats.monthlyRevenue}
        />

        <BestSellingDresses dresses={dashboard.bestSellingDresses} />
      </section>

      {/* Inventory Summary + Low Stock Products */}
      <section className="grid w-full grid-cols-1 items-stretch gap-4 xl:grid-cols-2">
        <InventorySummary inventory={dashboard.inventory} />

        <LowStockProducts products={dashboard.lowStockProducts} />
      </section>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Recent Rentals */}
        <div className="lg:col-span-2">
          <RecentRentals rentals={dashboard.recentRentals} />
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-1">
          <RecentActivity activities={dashboard.recentActivities} />
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;



