import { useCallback, useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";
import { getTasks } from "../../../services/staffService";
import { getMyOrders } from "../../../services/staffOrderService";

const normalize = (value) =>
  String(value || "")
    .trim()
    .toLowerCase();

function getPerformanceData() {
  const tasks = getTasks();
  const orders = getMyOrders();

  const completedTasks = tasks.filter(
    (task) => normalize(task.status) === "completed",
  ).length;

  const completedOrders = orders.filter((order) =>
    ["delivered", "completed"].includes(
      normalize(order.orderStatus || order.status),
    ),
  ).length;

  return [
    {
      period: "Current",
      tasks: completedTasks,
      orders: completedOrders,
    },
  ];
}

export default function MyPerformance() {
  const [data, setData] = useState(getPerformanceData);

  const refresh = useCallback(() => {
    setData(getPerformanceData());
  }, []);

  useEffect(() => {
    const events = [
      "smartstock-staff-updated",
      "smartstock-orders-updated",
      "smartstock:data-updated",
      "storage",
    ];

    events.forEach((event) => window.addEventListener(event, refresh));
    return () =>
      events.forEach((event) => window.removeEventListener(event, refresh));
  }, [refresh]);

  return (
    <section className="card p-4">
      <div className="mb-2">
        <h2 className="text-sm font-bold text-[var(--heading)]">
          My Performance
        </h2>
        <p className="mt-1 text-[11px] text-[var(--text-secondary)]">
          Your completed tasks and handled orders
        </p>
      </div>

      <div className="h-36 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            barGap={6}
            margin={{ top: 4, right: 8, left: -18, bottom: 0 }}
          >
            <CartesianGrid
              stroke="var(--border)"
              strokeDasharray="3 3"
              vertical={false}
            />
            <XAxis
              dataKey="period"
              tick={{ fill: "var(--text-secondary)", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fill: "var(--text-secondary)", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip />
            <Legend wrapperStyle={{ fontSize: "10px" }} />
            <Bar
              dataKey="tasks"
              name="Completed Tasks"
              fill="var(--primary)"
              radius={[4, 4, 0, 0]}
              barSize={22}
            />
            <Bar
              dataKey="orders"
              name="Completed Orders"
              fill="var(--champagne)"
              radius={[4, 4, 0, 0]}
              barSize={22}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <p className="mt-1 text-[10px] text-[var(--text-secondary)]">
        Customer service rating is not shown until verified rating data is
        available.
      </p>
    </section>
  );
}
