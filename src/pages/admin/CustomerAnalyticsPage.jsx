import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  UserPlus,
  ShoppingBag,
  DollarSign,
  Download,
  Printer,
  ArrowLeft,
  TrendingUp,
  Crown,
  Activity,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
} from "recharts";

import {
  getCustomers,
  subscribeCustomers,
} from "../../data/customerStore";

const COLORS = ["#71866d", "#a5b69d", "#c5d0bd", "#b9b6aa"];

const formatMoney = (amount) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);

const formatDate = (date) => {
  if (!date) return "—";

  const parsed = new Date(`${date}T00:00:00`);

  return Number.isNaN(parsed.getTime())
    ? "—"
    : parsed.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
};

const parseDate = (value) => {
  if (!value) return null;

  const date = new Date(`${value}T00:00:00`);

  return Number.isNaN(date.getTime()) ? null : date;
};

const getDateKey = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

const getPeriodDates = (period, customStart, customEnd) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (period === "custom") {
    return {
      start: parseDate(customStart),
      end: parseDate(customEnd),
    };
  }

  const start = new Date(today);

  if (period === "7days") start.setDate(today.getDate() - 6);
  if (period === "30days") start.setDate(today.getDate() - 29);
  if (period === "3months") start.setMonth(today.getMonth() - 3);
  if (period === "1year") start.setFullYear(today.getFullYear() - 1);

  return { start, end: today };
};

const isInRange = (value, start, end) => {
  const date = parseDate(value);

  if (!date) return false;
  if (start && date < start) return false;
  if (end && date > end) return false;

  return true;
};

function CustomerAnalyticsPage() {
  const [customers, setCustomers] = useState(() => getCustomers());

  const [period, setPeriod] = useState("30days");
  const [customStart, setCustomStart] = useState("");
  const [customEnd, setCustomEnd] = useState("");
  const [showCustomDates, setShowCustomDates] = useState(false);

  useEffect(() => {
    const refreshCustomers = () => {
      setCustomers(getCustomers());
    };

    return subscribeCustomers(refreshCustomers);
  }, []);

  const visibleCustomers = useMemo(
    () => customers.filter((customer) => customer.status !== "Archived"),
    [customers]
  );

  const { start, end } = getPeriodDates(
    period,
    customStart,
    customEnd
  );

  const filteredCustomers = useMemo(
    () =>
      visibleCustomers.filter((customer) =>
        isInRange(customer.joinDate, start, end)
      ),
    [visibleCustomers, start, end]
  );

  const allPurchases = useMemo(
    () =>
      visibleCustomers.flatMap((customer) =>
        (customer.purchases || []).map((purchase) => ({
          ...purchase,
          customerName: customer.name,
          customerId: customer.id,
        }))
      ),
    [visibleCustomers]
  );

  const filteredPurchases = useMemo(
    () =>
      allPurchases.filter(
        (purchase) =>
          purchase.status === "Completed" &&
          isInRange(purchase.date, start, end)
      ),
    [allPurchases, start, end]
  );

  const revenue = filteredPurchases.reduce(
    (total, purchase) => total + (Number(purchase.amount) || 0),
    0
  );

  const totalCustomers = visibleCustomers.length;

  const activeCustomers = visibleCustomers.filter(
    (customer) => customer.status === "Active"
  ).length;

  const totalLifetimeValue = visibleCustomers.reduce(
    (total, customer) => total + (Number(customer.totalSpent) || 0),
    0
  );

  const segmentData = ["VIP", "Regular", "New", "Inactive"].map(
    (segment, index) => ({
      name: segment,
      value: visibleCustomers.filter(
        (customer) => customer.segment === segment
      ).length,
      color: COLORS[index],
    })
  );

  const growthData = useMemo(() => {
    const groups = {};

    filteredCustomers.forEach((customer) => {
      const date = parseDate(customer.joinDate);
      if (!date) return;

      const key =
        period === "3months" || period === "1year"
          ? `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`
          : getDateKey(date);

      if (!groups[key]) {
        groups[key] = 0;
      }

      groups[key] += 1;
    });

    return Object.entries(groups)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, count]) => ({
        date,
        customers: count,
      }));
  }, [filteredCustomers, period]);

  const purchaseChartData = useMemo(() => {
    const groups = {};

    filteredPurchases.forEach((purchase) => {
      const date = parseDate(purchase.date);
      if (!date) return;

      const key =
        period === "3months" || period === "1year"
          ? `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`
          : getDateKey(date);

      if (!groups[key]) {
        groups[key] = { date: key, orders: 0, revenue: 0 };
      }

      groups[key].orders += 1;
      groups[key].revenue += Number(purchase.amount) || 0;
    });

    return Object.values(groups).sort((a, b) =>
      a.date.localeCompare(b.date)
    );
  }, [filteredPurchases, period]);

  const topCustomers = useMemo(
    () =>
      [...visibleCustomers]
        .sort(
          (a, b) =>
            (Number(b.totalSpent) || 0) -
            (Number(a.totalSpent) || 0)
        )
        .slice(0, 5),
    [visibleCustomers]
  );

  const activities = useMemo(
    () =>
      visibleCustomers
        .flatMap((customer) =>
          (customer.activities || []).map((activity) => ({
            ...activity,
            customerName: customer.name,
          }))
        )
        .filter((activity) =>
          isInRange(activity.date, start, end)
        )
        .sort(
          (a, b) =>
            (parseDate(b.date)?.getTime() || 0) -
            (parseDate(a.date)?.getTime() || 0)
        )
        .slice(0, 10),
    [visibleCustomers, start, end]
  );

  const exportCSV = () => {
    const rows = [
      ["Customer Name", "Email", "Segment", "Status", "Orders", "Lifetime Spent"],
      ...visibleCustomers.map((customer) => [
        customer.name,
        customer.email,
        customer.segment,
        customer.status,
        customer.totalOrders,
        customer.totalSpent,
      ]),
    ];

    const csv = rows
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "SmartStock-Customer-Analytics.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const summaryCards = [
    {
      title: "Total Customers",
      value: totalCustomers.toLocaleString(),
      detail: `${activeCustomers} active customers`,
      icon: Users,
    },
    {
      title: "New Customers",
      value: filteredCustomers.length.toLocaleString(),
      detail: "In selected period",
      icon: UserPlus,
    },
    {
      title: "Completed Purchases",
      value: filteredPurchases.length.toLocaleString(),
      detail: "Recorded purchase history",
      icon: ShoppingBag,
    },
    {
      title: "Purchase Revenue",
      value: formatMoney(revenue),
      detail: "Completed purchases in period",
      icon: DollarSign,
    },
  ];

  return (
    <div className="w-full min-w-0 space-y-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            to="/admin/customers"
            className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--primary)]"
          >
            <ArrowLeft size={17} />
            Back to Customer Management
          </Link>

          <h1 className="text-2xl font-bold text-[var(--heading)]">
            Customer Analytics & Reports
          </h1>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Analyze customer growth, segments, purchases and activity.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={exportCSV}
            className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--heading)] hover:bg-[var(--light-beige)]"
          >
            <Download size={18} />
            Export CSV
          </button>

          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--primary-hover)]"
          >
            <Printer size={18} />
            Print / Save PDF
          </button>
        </div>
      </div>

      {/* Date Filters */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="mb-4 flex items-center gap-2">
          <Activity size={19} className="text-[var(--primary)]" />
          <h2 className="font-semibold text-[var(--heading)]">
            Analytics Date Range
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {[
            ["7days", "7 Days"],
            ["30days", "30 Days"],
            ["3months", "3 Months"],
            ["1year", "1 Year"],
            ["custom", "Custom Range"],
          ].map(([value, label]) => (
            <button
              key={value}
              onClick={() => { setPeriod(value); setShowCustomDates(value === "custom"); }}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                period === value
                  ? "bg-[var(--primary)] text-white"
                  : "border border-[var(--border)] text-[var(--heading)] hover:bg-[var(--light-beige)]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {period === "custom" && showCustomDates && (
          <div className="mt-4 flex flex-wrap gap-4">
            <label className="text-sm text-[var(--text-secondary)]">
              Start Date
              <input
                type="date"
                value={customStart}
                onChange={(event) => { const value = event.target.value; setCustomStart(value); if (customEnd && value) setShowCustomDates(false); }}
                className="mt-1 block rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-[var(--heading)]"
              />
            </label>

            <label className="text-sm text-[var(--text-secondary)]">
              End Date
              <input
                type="date"
                value={customEnd}
                min={customStart || undefined}
                onChange={(event) => { const value = event.target.value; setCustomEnd(value); if (customStart && value) setShowCustomDates(false); }}
                className="mt-1 block rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-[var(--heading)]"
              />
            </label>
          </div>
        )}
      </section>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-[var(--text-secondary)]">
                  {card.title}
                </p>
                <div className="rounded-xl bg-[var(--light-beige)] p-3 text-[var(--primary)]">
                  <Icon size={21} />
                </div>
              </div>

              <h3 className="mt-4 text-2xl font-bold text-[var(--heading)]">
                {card.value}
              </h3>

              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                {card.detail}
              </p>
            </div>
          );
        })}
      </div>

      {/* Growth and Segments */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <h2 className="text-lg font-bold text-[var(--heading)]">
            Customer Growth
          </h2>
          <p className="mb-5 text-sm text-[var(--text-secondary)]">
            New customer registrations in selected period
          </p>

          <div className="h-[290px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={growthData}>
                <defs>
                  <linearGradient id="customerGrowthFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#71866d" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#71866d" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="customers"
                  stroke="#71866d"
                  strokeWidth={3}
                  fill="url(#customerGrowthFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {growthData.length === 0 && (
            <p className="text-center text-sm text-[var(--text-secondary)]">
              No new customer registrations in this period.
            </p>
          )}
        </section>

        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <h2 className="text-lg font-bold text-[var(--heading)]">
            Customer Segments
          </h2>
          <p className="mb-5 text-sm text-[var(--text-secondary)]">
            Current customer distribution by segment
          </p>

          <div className="h-[290px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={segmentData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="48%"
                  outerRadius={95}
                  label={({ name, percent }) =>
                    percent > 0 ? `${name} ${(percent * 100).toFixed(0)}%` : ""
                  }
                >
                  {segmentData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      {/* Purchase Analytics */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <h2 className="text-lg font-bold text-[var(--heading)]">
          Purchase Analytics
        </h2>
        <p className="mb-5 text-sm text-[var(--text-secondary)]">
          Completed purchase records and revenue in selected period
        </p>

        <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-[var(--background)] p-4">
            <p className="text-sm text-[var(--text-secondary)]">Orders</p>
            <p className="mt-2 text-xl font-bold text-[var(--heading)]">
              {filteredPurchases.length}
            </p>
          </div>

          <div className="rounded-xl bg-[var(--background)] p-4">
            <p className="text-sm text-[var(--text-secondary)]">Revenue</p>
            <p className="mt-2 text-xl font-bold text-[var(--heading)]">
              {formatMoney(revenue)}
            </p>
          </div>

          <div className="rounded-xl bg-[var(--background)] p-4">
            <p className="text-sm text-[var(--text-secondary)]">Lifetime Customer Spend</p>
            <p className="mt-2 text-xl font-bold text-[var(--heading)]">
              {formatMoney(totalLifetimeValue)}
            </p>
          </div>
        </div>

        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={purchaseChartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="date" tick={{ fontSize: 11 }} />
              <YAxis yAxisId="orders" allowDecimals={false} />
              <YAxis yAxisId="revenue" orientation="right" />
              <Tooltip />
              <Legend />
              <Bar
                yAxisId="orders"
                dataKey="orders"
                name="Orders"
                fill="#a5b69d"
                radius={[5, 5, 0, 0]}
              />
              <Bar
                yAxisId="revenue"
                dataKey="revenue"
                name="Revenue ($)"
                fill="#71866d"
                radius={[5, 5, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {purchaseChartData.length === 0 && (
          <p className="text-center text-sm text-[var(--text-secondary)]">
            No completed purchase records in this period.
          </p>
        )}
      </section>

      {/* Top Customers */}
      <section className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
        <div className="flex items-center gap-2 border-b border-[var(--border)] p-5">
          <Crown size={20} className="text-[var(--primary)]" />
          <div>
            <h2 className="text-lg font-bold text-[var(--heading)]">
              Top Customers
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Ranked by lifetime total spending
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="bg-[var(--background)] text-[var(--text-secondary)]">
              <tr>
                <th className="px-5 py-3">Customer</th>
                <th className="px-5 py-3">Segment</th>
                <th className="px-5 py-3">Total Orders</th>
                <th className="px-5 py-3">Lifetime Spent</th>
              </tr>
            </thead>
            <tbody>
              {topCustomers.map((customer) => (
                <tr key={customer.id} className="border-t border-[var(--border)]">
                  <td className="px-5 py-4 font-semibold text-[var(--heading)]">
                    {customer.name}
                  </td>
                  <td className="px-5 py-4 text-[var(--text-secondary)]">
                    {customer.segment || "—"}
                  </td>
                  <td className="px-5 py-4 text-[var(--heading)]">
                    {customer.totalOrders || 0}
                  </td>
                  <td className="px-5 py-4 font-semibold text-[var(--heading)]">
                    {formatMoney(customer.totalSpent)}
                  </td>
                </tr>
              ))}

              {topCustomers.length === 0 && (
                <tr>
                  <td colSpan="4" className="px-5 py-8 text-center text-[var(--text-secondary)]">
                    No customer records available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Customer Activity */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <h2 className="text-lg font-bold text-[var(--heading)]">
          Customer Activity
        </h2>
        <p className="mb-5 text-sm text-[var(--text-secondary)]">
          Latest recorded customer activities in selected period
        </p>

        <div className="space-y-4">
          {activities.map((activity, index) => (
            <div
              key={`${activity.customerName}-${activity.date}-${index}`}
              className="flex gap-3 border-b border-[var(--border)] pb-4 last:border-0"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--light-beige)] text-[var(--primary)]">
                <Activity size={18} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="font-semibold text-[var(--heading)]">
                  {activity.title}
                </p>
                <p className="text-sm text-[var(--text-secondary)]">
                  {activity.customerName} · {activity.description}
                </p>
              </div>

              <span className="shrink-0 text-xs text-[var(--text-secondary)]">
                {formatDate(activity.date)}
              </span>
            </div>
          ))}

          {activities.length === 0 && (
            <p className="py-6 text-center text-sm text-[var(--text-secondary)]">
              No customer activities recorded in this period.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}

export default CustomerAnalyticsPage;