import { useMemo, useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

const PERIODS = [
  { label: "7 Days", days: 7 },
  { label: "30 Days", days: 30 },
  { label: "3 Months", days: 90 },
  { label: "1 Year", days: 365 },
];

const OrderOverview = ({ orders = [] }) => {
  const [period, setPeriod] = useState(30);

  const chartData = useMemo(() => {
    const today = new Date();
    const data = [];

    for (let i = period - 1; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);

      const dayOrders = orders.filter((order) => {
        const orderDate = new Date(order.orderDate || order.createdAt);

        return (
          !Number.isNaN(orderDate.getTime()) &&
          orderDate.toDateString() === date.toDateString()
        );
      });

      data.push({
        date: date.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
        orders: dayOrders.length,
        revenue: dayOrders
          .filter((order) => order.paymentStatus === "Paid")
          .reduce((sum, order) => sum + Number(order.total || 0), 0),
      });
    }

    return data;
  }, [orders, period]);

  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[var(--heading)]">
            Orders Overview
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Track orders and revenue over time
          </p>
        </div>

        <select
          value={period}
          onChange={(event) => setPeriod(Number(event.target.value))}
          className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--heading)] outline-none focus:border-[var(--primary)]"
        >
          {PERIODS.map((item) => (
            <option key={item.days} value={item.days}>
              {item.label}
            </option>
          ))}
        </select>
      </div>

      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="ordersGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
              </linearGradient>

              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#9AAB92" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#9AAB92" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              stroke="var(--border)"
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey="date"
              tick={{ fill: "var(--text-secondary)", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              interval="preserveStartEnd"
            />

            <YAxis
              yAxisId="orders"
              allowDecimals={false}
              tick={{ fill: "var(--text-secondary)", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              yAxisId="revenue"
              orientation="right"
              tick={{ fill: "var(--text-secondary)", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "12px",
                color: "var(--heading)",
              }}
              formatter={(value, name) =>
                name === "Revenue"
                  ? [`$${Number(value).toLocaleString()}`, name]
                  : [value, name]
              }
            />

            <Legend />

            <Area
              yAxisId="orders"
              type="monotone"
              dataKey="orders"
              name="Orders"
              stroke="var(--primary)"
              strokeWidth={2}
              fill="url(#ordersGradient)"
            />

            <Area
              yAxisId="revenue"
              type="monotone"
              dataKey="revenue"
              name="Revenue"
              stroke="#9AAB92"
              strokeWidth={2}
              fill="url(#revenueGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};

export default OrderOverview;
