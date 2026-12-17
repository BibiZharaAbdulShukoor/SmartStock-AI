import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { ChartNoAxesColumnIncreasing } from "lucide-react";

export default function StaffStatistics({ staff }) {
  const data = [
    {
      role: "Admins",
      count: staff.filter((person) => person.role === "Admin").length,
    },
    {
      role: "Managers",
      count: staff.filter((person) => person.role === "Manager").length,
    },
    {
      role: "Staff",
      count: staff.filter((person) => person.role === "Staff").length,
    },
  ];

  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm">
      <h3 className="mb-4 flex items-center gap-2 font-serif text-lg font-bold text-[var(--heading)]">
        <ChartNoAxesColumnIncreasing
          size={21}
          className="text-[var(--primary)]"
        />
        Staff Statistics
      </h3>

      <div className="h-[190px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{
              top: 10,
              right: 5,
              left: -20,
              bottom: 0,
            }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="var(--border)"
            />

            <XAxis
              dataKey="role"
              tick={{ fill: "var(--text-secondary)", fontSize: 11 }}
              axisLine={{ stroke: "var(--border)" }}
              tickLine={false}
            />

            <YAxis
              allowDecimals={false}
              tick={{ fill: "var(--text-secondary)", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip
              cursor={{ fill: "var(--light-beige)" }}
              contentStyle={{
                borderRadius: 12,
                border: "1px solid var(--border)",
                backgroundColor: "var(--surface)",
                color: "var(--heading)",
                fontSize: 12,
              }}
            />

            <Bar
              dataKey="count"
              fill="var(--primary)"
              radius={[5, 5, 0, 0]}
              barSize={38}
              label={{
                position: "top",
                fill: "var(--heading)",
                fontSize: 12,
                fontWeight: 700,
              }}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
