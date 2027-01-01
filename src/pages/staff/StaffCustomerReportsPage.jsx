import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Download,
  Users,
  UserPlus,
  UserCheck,
  Crown,
  FileBarChart2,
} from "lucide-react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
  Legend,
} from "recharts";
import StaffPageHeader from "../../components/staff-panel/common/StaffPageHeader";
import { getCustomers } from "../../data/customerStore";
import { getOrders } from "../../services/storage/orderStorage";

const COLORS = ["#71856b", "#d5b77a", "#b9c5b1", "#a78b70"];
const money = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);

const matchesOrder = (order, customer) => {
  const linked = order.customer || {};
  const id = order.customerId || linked.id || linked.customerId;
  if (id && String(id) === String(customer.id)) return true;

  const email = String(order.customerEmail || linked.email || "")
    .trim()
    .toLowerCase();
  if (
    email &&
    email ===
      String(customer.email || "")
        .trim()
        .toLowerCase()
  )
    return true;

  const name = String(order.customerName || linked.name || "")
    .trim()
    .toLowerCase();
  return Boolean(
    name &&
    name ===
      String(customer.name || "")
        .trim()
        .toLowerCase(),
  );
};

export default function StaffCustomerReportsPage() {
  const navigate = useNavigate();
  const [range, setRange] = useState("This Year");
  const [topSort, setTopSort] = useState("spending");

  const data = useMemo(() => {
    const customers = getCustomers();
    const orders = getOrders();
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 1);

    if (range === "This Month") start.setDate(1);
    if (range === "This Week") {
      start.setDate(now.getDate() - now.getDay());
      start.setHours(0, 0, 0, 0);
    }
    if (range === "Last 3 Months") {
      start.setMonth(now.getMonth() - 2, 1);
    }

    const filtered = customers.filter((customer) => {
      const date = new Date(customer.joinDate || customer.createdAt || 0);
      return !Number.isNaN(date.getTime()) && date >= start && date <= now;
    });

    const rows = customers.map((customer) => {
      const customerOrders = orders.filter((order) =>
        matchesOrder(order, customer),
      );
      const spent = customerOrders.reduce(
        (sum, order) =>
          sum +
          (Number(
            order.total ??
              order.totalAmount ??
              order.grandTotal ??
              order.subtotal,
          ) || 0),
        0,
      );
      return {
        ...customer,
        orderCount: customerOrders.length || Number(customer.totalOrders || 0),
        spending: customerOrders.length
          ? spent
          : Number(customer.totalSpent || 0),
      };
    });

    const daily = range === "This Week" || range === "This Month";
    const count =
      range === "This Week"
        ? 7
        : range === "This Month"
          ? new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate()
          : range === "Last 3 Months"
            ? 3
            : 12;
    const trend = Array.from({ length: count }, (_, index) => {
      const pointDate = new Date(start);
      if (daily) pointDate.setDate(start.getDate() + index);
      else pointDate.setMonth(start.getMonth() + index, 1);
      const customersCount = filtered.filter((customer) => {
        const date = new Date(customer.joinDate || customer.createdAt || 0);
        return daily
          ? date.getFullYear() === pointDate.getFullYear() &&
              date.getMonth() === pointDate.getMonth() &&
              date.getDate() === pointDate.getDate()
          : date.getFullYear() === pointDate.getFullYear() &&
              date.getMonth() === pointDate.getMonth();
      }).length;
      return {
        month: daily
          ? `${pointDate.getDate()}/${pointDate.getMonth() + 1}`
          : pointDate.toLocaleDateString("en-US", { month: "short" }),
        customers: customersCount,
      };
    });

    const types = ["VIP", "Regular", "New"].map((type) => ({
      name: type,
      value: customers.filter((customer) => customer.segment === type).length,
    }));

    const statuses = ["Active", "Pending", "Inactive"].map((status) => ({
      name: status,
      value: customers.filter(
        (customer) =>
          String(customer.status || "Active").toLowerCase() ===
          status.toLowerCase(),
      ).length,
    }));

    const spending = [
      {
        name: "VIP",
        amount: rows
          .filter((c) => c.segment === "VIP")
          .reduce((s, c) => s + c.spending, 0),
      },
      {
        name: "Regular",
        amount: rows
          .filter((c) => c.segment === "Regular")
          .reduce((s, c) => s + c.spending, 0),
      },
      {
        name: "New",
        amount: rows
          .filter((c) => c.segment === "New")
          .reduce((s, c) => s + c.spending, 0),
      },
    ];

    return {
      customers,
      rows,
      filtered,
      trend,
      types,
      statuses,
      spending,
      top: [...rows]
        .sort((a, b) =>
          topSort === "orders"
            ? b.orderCount - a.orderCount
            : b.spending - a.spending,
        )
        .slice(0, 5),
    };
  }, [range, topSort]);

  const active = data.customers.filter(
    (customer) =>
      String(customer.status || "Active").toLowerCase() === "active",
  ).length;
  const vip = data.customers.filter(
    (customer) => customer.segment === "VIP",
  ).length;

  const exportReport = () => {
    const headers = [
      "Customer ID",
      "Name",
      "Email",
      "Type",
      "Orders",
      "Total Spent",
      "Status",
    ];
    const lines = data.filtered.map((customer) => [
      customer.id,
      customer.name,
      customer.email || "",
      customer.segment || "Regular",
      customer.orderCount,
      customer.spending,
      customer.status || "Active",
    ]);
    const csv = [headers, ...lines]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(","),
      )
      .join("\n");
    const url = URL.createObjectURL(
      new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "staff-customer-report.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <StaffPageHeader
        title="Customer Reports"
        subtitle="Customer registration, activity, type distribution and spending insights."
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => navigate("/staff/customers")}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary)]"
        >
          <ArrowLeft size={16} /> Back to Customers
        </button>
        <div className="flex flex-wrap gap-2">
          <select
            value={range}
            onChange={(event) => setRange(event.target.value)}
            className="rounded-xl border border-[var(--border)] bg-white px-3 py-2 text-sm"
          >
            {["This Week", "This Month", "Last 3 Months", "This Year"].map(
              (item) => (
                <option key={item}>{item}</option>
              ),
            )}
          </select>
          <button
            onClick={exportReport}
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-2 text-sm font-semibold text-white"
          >
            <Download size={16} /> Export CSV
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Total Customers",
            value: data.customers.length,
            icon: Users,
          },
          {
            label: "New Customers",
            value: data.filtered.length,
            icon: UserPlus,
          },
          { label: "Active Customers", value: active, icon: UserCheck },
          { label: "VIP Customers", value: vip, icon: Crown },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center justify-start gap-4">
                <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#e9ede5] text-[#5f6f5c]">
                  <Icon size={21} />
                </div>
                <div className="min-w-0 text-left">
                  <p className="text-sm font-medium text-[var(--text-secondary)]">
                    {item.label}
                  </p>
                  <p className="mt-1 text-2xl font-bold text-[var(--heading)]">
                    {item.value}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <section className="rounded-2xl border border-[var(--border)] bg-white p-5">
          <h2 className="font-bold text-[var(--heading)]">
            Customer Registration Trends
          </h2>
          <p className="mb-4 mt-1 text-xs text-[var(--text-secondary)]">
            New registrations by month in the selected period.
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.trend}>
                <CartesianGrid
                  stroke="#e9ede5"
                  strokeDasharray="4 5"
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#879184", fontSize: 12 }}
                />
                <YAxis
                  allowDecimals={false}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#879184", fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #d9ded5",
                    borderRadius: "12px",
                    boxShadow: "0 8px 24px rgba(37,45,39,0.08)",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="customers"
                  name="New customers"
                  stroke="#71856b"
                  strokeWidth={3}
                  dot={{
                    r: 4,
                    fill: "#71856b",
                    stroke: "#fff",
                    strokeWidth: 2,
                  }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="rounded-2xl border border-[var(--border)] bg-white p-5">
          <h2 className="font-bold text-[var(--heading)]">
            Customer Type Distribution
          </h2>
          <p className="mb-4 mt-1 text-xs text-[var(--text-secondary)]">
            Breakdown by customer segment.
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.types}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={58}
                  outerRadius={88}
                  paddingAngle={4}
                  stroke="#fff"
                  strokeWidth={3}
                >
                  {data.types.map((entry, index) => (
                    <Cell key={entry.name} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #d9ded5",
                    borderRadius: "12px",
                    boxShadow: "0 8px 24px rgba(37,45,39,0.08)",
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="rounded-2xl border border-[var(--border)] bg-white p-5">
          <h2 className="font-bold text-[var(--heading)]">
            Customer Status Overview
          </h2>
          <p className="mb-4 mt-1 text-xs text-[var(--text-secondary)]">
            Current customer account statuses.
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.statuses}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={86}
                  paddingAngle={4}
                  stroke="#fff"
                  strokeWidth={3}
                >
                  {data.statuses.map((entry, index) => (
                    <Cell key={entry.name} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #d9ded5",
                    borderRadius: "12px",
                    boxShadow: "0 8px 24px rgba(37,45,39,0.08)",
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="rounded-2xl border border-[var(--border)] bg-white p-5">
          <h2 className="font-bold text-[var(--heading)]">
            Customer Spending Overview
          </h2>
          <p className="mb-4 mt-1 text-xs text-[var(--text-secondary)]">
            Recorded spending grouped by customer type.
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.spending}>
                <CartesianGrid
                  stroke="#e9ede5"
                  strokeDasharray="4 5"
                  vertical={false}
                />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#879184", fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#879184", fontSize: 12 }}
                />
                <Tooltip formatter={(value) => money(value)} />
                <Bar
                  dataKey="amount"
                  name="Spending"
                  fill="#a78b70"
                  radius={[9, 9, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      <section className="rounded-2xl border border-[var(--border)] bg-white p-5">
        <div className="mb-4 flex items-center gap-2">
          <FileBarChart2 size={19} className="text-[var(--primary)]" />
          <h2 className="font-bold text-[var(--heading)]">Top Customers</h2>
          <select
            value={topSort}
            onChange={(event) => setTopSort(event.target.value)}
            className="ml-auto rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-sm"
          >
            <option value="spending">Highest Spending</option>
            <option value="orders">Most Orders</option>
          </select>
        </div>
        {data.top.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="border-b border-[var(--border)] text-[var(--text-secondary)]">
                <tr>
                  <th className="py-3">Rank</th>
                  <th className="py-3">Customer</th>
                  <th className="py-3">Orders</th>
                  <th className="py-3 text-right">Total Spent</th>
                </tr>
              </thead>
              <tbody>
                {data.top.map((customer, index) => (
                  <tr
                    key={customer.id}
                    className="border-b border-[var(--border)] last:border-0"
                  >
                    <td className="py-3 font-semibold">#{index + 1}</td>
                    <td className="py-3">
                      <p className="font-semibold text-[var(--heading)]">
                        {customer.name}
                      </p>
                      <p className="text-xs text-[var(--text-secondary)]">
                        {customer.email}
                      </p>
                    </td>
                    <td className="py-3">{customer.orderCount}</td>
                    <td className="py-3 text-right font-semibold">
                      {money(customer.spending)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="py-8 text-center text-sm text-[var(--text-secondary)]">
            No customer records available.
          </p>
        )}
      </section>
    </div>
  );
}
