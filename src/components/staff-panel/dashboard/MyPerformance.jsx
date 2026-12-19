import { useEffect, useState } from "react";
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
import { getPerformance } from "../../../services/staffService";
export default function MyPerformance() {
  const [data, setData] = useState(getPerformance());
  useEffect(() => {
    const f = () => setData(getPerformance());
    window.addEventListener("smartstock-staff-updated", f);
    return () => window.removeEventListener("smartstock-staff-updated", f);
  }, []);
  return (
    <section className="card p-5">
      <div className="mb-4">
        <h2 className="font-bold text-[var(--heading)]">My Performance</h2>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          Monthly completed tasks and handled orders (demo data)
        </p>
      </div>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barGap={8}>
            <CartesianGrid
              stroke="var(--border)"
              strokeDasharray="3 3"
              vertical={false}
            />
            <XAxis
              dataKey="month"
              tick={{ fill: "var(--text-secondary)", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "var(--text-secondary)", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip />
            <Legend />
            <Bar
              dataKey="tasks"
              name="Tasks"
              fill="var(--primary)"
              radius={[5, 5, 0, 0]}
            />
            <Bar
              dataKey="orders"
              name="Orders"
              fill="var(--champagne)"
              radius={[5, 5, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-2 text-xs text-[var(--text-secondary)]">
        Customer service rating is not shown until verified rating data is
        available.
      </p>
    </section>
  );
}
