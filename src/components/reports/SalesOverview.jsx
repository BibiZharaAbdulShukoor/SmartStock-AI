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
const money = (v) => `$${Number(v || 0).toLocaleString()}`;
export default function SalesOverview({ period, data = [] }) {
  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--shadow)] sm:p-5">
      <div className="mb-5 flex items-center gap-2">
        <TrendingUp size={19} className="text-[var(--primary)]" />
        <h2 className="font-bold text-[var(--heading)]">
          Sales Overview · {period}
        </h2>
      </div>
      {data.length ? (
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
                formatter={(v, n) => [n === "Sales" ? money(v) : v, n]}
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
                dot={{ r: 3 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="flex h-[270px] items-center justify-center text-sm text-[var(--text-secondary)]">
          No orders recorded in this period.
        </div>
      )}
    </section>
  );
}
