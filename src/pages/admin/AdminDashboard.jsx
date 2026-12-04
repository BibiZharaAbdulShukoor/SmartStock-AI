import { useCallback, useEffect, useState } from "react";

import {
  Shirt,
  CheckCircle2,
  CalendarDays,
  AlertTriangle,
  Users,
  DollarSign,
  ShoppingBag,
  RefreshCw,
  ChevronDown,
} from "lucide-react";

import StatCard from "../../components/dashboard/StatCard";

import {
  getDashboardData,
  formatCurrency,
} from "../../services/dashboard/dashboardService";

function AdminDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load dashboard data
  const loadDashboard = useCallback(() => {
    setDashboard(getDashboardData());
    setLoading(false);
  }, []);

  // Update dashboard automatically
  useEffect(() => {
    loadDashboard();

    window.addEventListener("storage", loadDashboard);
    window.addEventListener("smartstock:data-updated", loadDashboard);
    window.addEventListener("focus", loadDashboard);

    return () => {
      window.removeEventListener("storage", loadDashboard);
      window.removeEventListener("smartstock:data-updated", loadDashboard);
      window.removeEventListener("focus", loadDashboard);
    };
  }, [loadDashboard]);

  if (loading || !dashboard) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <RefreshCw size={28} className="animate-spin text-[#B98A3D]" />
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
      iconColor: "text-[#B98A3D]",
      iconBg: "bg-[#F7EBD3]",
    },
    {
      title: "Available Dresses",
      value: stats.availableDresses.toLocaleString(),
      description: "Ready for rental",
      icon: CheckCircle2,
      iconColor: "text-[#B98A3D]",
      iconBg: "bg-[#F7EBD3]",
    },
    {
      title: "Low Stock",
      value: stats.lowStock.toLocaleString(),
      description: "Products needing attention",
      icon: AlertTriangle,
      iconColor: "text-[#B98A3D]",
      iconBg: "bg-[#F7EBD3]",
    },
    {
      title: "Active Rentals",
      value: stats.activeRentals.toLocaleString(),
      description: "Currently rented",
      icon: CalendarDays,
      iconColor: "text-[#B98A3D]",
      iconBg: "bg-[#F7EBD3]",
    },
    {
      title: "Total Sales",
      value: formatCurrency(stats.totalRevenue),
      description: "Recorded order revenue",
      icon: DollarSign,
      iconColor: "text-[#B98A3D]",
      iconBg: "bg-[#F7EBD3]",
    },
    {
      title: "Total Customers",
      value: stats.totalCustomers.toLocaleString(),
      description: "Registered customers",
      icon: Users,
      iconColor: "text-[#B98A3D]",
      iconBg: "bg-[#F7EBD3]",
    },
  ];

  return (
    <div className="w-full space-y-4">
      {/* Dashboard Heading */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-3xl font-bold tracking-tight text-[#30251D] sm:text-[34px]">
            Dashboard Overview
          </h1>

          <p className="mt-1 text-[13px] text-[#766B60]">
            Welcome back! Here's what's happening with your boutique today.
          </p>
        </div>

        {/* Date Filter */}
        <button
          type="button"
          className="flex h-10 items-center gap-3 rounded-xl border border-[#EDE2D2] bg-white px-3.5 text-xs font-medium text-[#514438] shadow-sm transition hover:border-[#C49A50]"
        >
          <CalendarDays size={15} className="text-[#A98547]" />

          <span>Last 30 Days</span>

          <ChevronDown size={14} className="text-[#8F8171]" />
        </button>
      </div>

      {/* Statistics Cards */}
      <section className="w-full">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {statCards.map((card) => (
            <StatCard key={card.title} {...card} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default AdminDashboard;
