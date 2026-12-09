import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { ChartColumnIncreasing, ArrowRight } from "lucide-react";

const chartData = [
  { name: "Evening", dresses: 320 },
  { name: "Party", dresses: 280 },
  { name: "Bridal", dresses: 220 },
  { name: "Engagement", dresses: 180 },
  { name: "Prom", dresses: 120 },
  { name: "Casual", dresses: 100 },
  { name: "Formal", dresses: 80 },
  { name: "Other", dresses: 50 },
];

export default function CategoryOverview() {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";

  const chartText = isDark ? "#B8AD9B" : "#51483D";
  const chartMuted = isDark ? "#B8AD9B" : "#81796E";
  const chartBorder = isDark ? "#403727" : "#EDE3D0";
  const chartCursor = isDark ? "#30291E" : "#FBF7F0";
  const tooltipBackground = isDark ? "#211E18" : "#FFFFFF";

  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm transition-colors duration-300">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="flex items-center gap-2 font-serif text-lg font-semibold text-[var(--heading)]">
          <ChartColumnIncreasing className="text-[var(--primary)]" />
          Category Overview
        </h2>

        <button className="flex items-center gap-1 text-sm font-semibold text-[var(--primary)] transition hover:opacity-80">
          View Details <ArrowRight size={16} />
        </button>
      </div>

      <div className="h-[270px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 20, right: 8, left: -15, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={true}
              stroke={chartBorder}
            />

            <XAxis
              dataKey="name"
              tick={{ fill: chartText, fontSize: 11 }}
              axisLine={{ stroke: chartBorder }}
              tickLine={false}
            />

            <YAxis
              tick={{ fill: chartMuted, fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip
              cursor={{ fill: chartCursor }}
              contentStyle={{
                borderRadius: "12px",
                border: `1px solid ${chartBorder}`,
                backgroundColor: tooltipBackground,
                color: isDark ? "#F5F0E6" : "#292521",
              }}
              labelStyle={{
                color: isDark ? "#F5F0E6" : "#292521",
              }}
              itemStyle={{
                color: isDark ? "#D6B36A" : "#C5963D",
              }}
            />

            <Bar
              dataKey="dresses"
              name="Total Dresses"
              fill="var(--primary)"
              radius={[7, 7, 0, 0]}
              barSize={38}
              label={{
                position: "top",
                fill: chartText,
                fontSize: 11,
              }}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
