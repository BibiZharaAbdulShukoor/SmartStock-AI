import {
  CartesianGrid,
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { TrendingUp } from "lucide-react";
import { salesData } from "../../data/reportData";

const money = (value) => `$${Number(value).toLocaleString()}`;
export default function SalesOverview({ period }) {
  const data =
    period === "7 Days"
      ? salesData.slice(-5)
      : period === "1 Year"
        ? salesData
        : salesData.slice(-8);
  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--shadow)] sm:p-5">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <TrendingUp size={19} className="text-[var(--primary)]" />
          <h2 className="font-bold text-[var(--heading)]">Sales Overview</h2>
        </div>
        <div className="flex items-center gap-4 text-xs text-[var(--text-secondary)]">
          <span className="flex items-center gap-1.5">
            <i className="h-2.5 w-2.5 rounded-full bg-[var(--primary)]" /> Sales
          </span>
          <span className="flex items-center gap-1.5">
            <i className="h-2.5 w-2.5 rounded-sm bg-[var(--champagne)]" />{" "}
            Orders
          </span>
        </div>
      </div>
      <div className="h-[270px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={data}
            margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
          >
            <CartesianGrid
              stroke="var(--border)"
              strokeDasharray="3 4"
              vertical={false}
            />
            <XAxis
              dataKey="date"
              tick={{ fill: "var(--text-secondary)", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              yAxisId="sales"
              tickFormatter={(v) => `${v / 1000}k`}
              tick={{ fill: "var(--text-secondary)", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              width={38}
            />
            <YAxis yAxisId="orders" orientation="right" hide />
            <Tooltip
              formatter={(value, name) => [
                name === "Sales" ? money(value) : value,
                name,
              ]}
              contentStyle={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: 12,
                color: "var(--heading)",
              }}
            />
            <Legend />
            <Bar
              yAxisId="orders"
              dataKey="orders"
              name="Orders"
              fill="var(--champagne)"
              radius={[5, 5, 0, 0]}
              barSize={22}
            />
            <Line
              yAxisId="sales"
              type="monotone"
              dataKey="sales"
              name="Sales"
              stroke="var(--primary)"
              strokeWidth={3}
              dot={{
                r: 3,
                fill: "var(--primary)",
                stroke: "var(--surface)",
                strokeWidth: 2,
              }}
              activeDot={{ r: 6 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
