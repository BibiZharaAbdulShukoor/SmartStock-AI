import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

import { Tags } from "lucide-react";
import { categoryData } from "../../data/reportData";

const COLORS = [
  "var(--primary)",
  "var(--champagne)",
  "#8fa18a",
  "#c7b5a5",
  "#d7dcd2",
];

export default function SalesByCategory({ onCategoryClick }) {
  return (
    <section className="min-w-0 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--shadow)] sm:p-5">
      {/* Header */}
      <div className="mb-3 flex items-center gap-2">
        <Tags size={18} className="shrink-0 text-[var(--primary)]" />

        <h2 className="font-bold text-[var(--heading)]">Sales by Category</h2>
      </div>

      {/* Chart & Legend */}
      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] items-center gap-2">
        {/* Donut Chart */}
        <div className="relative mx-auto h-[170px] w-full min-w-0 max-w-[180px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={48}
                outerRadius={68}
                paddingAngle={2}
                stroke="var(--surface)"
                strokeWidth={1}
                onClick={(d) => onCategoryClick?.(d.name)}
              >
                {categoryData.map((entry, i) => (
                  <Cell
                    key={entry.name}
                    fill={COLORS[i % COLORS.length]}
                    cursor="pointer"
                  />
                ))}
              </Pie>

              <Tooltip
                formatter={(v, n) => [`${v}%`, n]}
                contentStyle={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: 10,
                  color: "var(--heading)",
                }}
              />
            </PieChart>
          </ResponsiveContainer>

          {/* Center Text */}
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <strong className="text-base font-bold text-[var(--heading)] sm:text-lg">
              $68,750
            </strong>

            <span className="text-[10px] text-[var(--text-secondary)]">
              Total Sales
            </span>
          </div>
        </div>

        {/* Category Legend */}
        <div className="min-w-0 space-y-3">
          {categoryData.map((item, i) => (
            <button
              key={item.name}
              onClick={() => onCategoryClick?.(item.name)}
              className="flex w-full min-w-0 items-center justify-between gap-2 text-left text-xs hover:text-[var(--primary)]"
            >
              <span className="flex min-w-0 items-center gap-2">
                <i
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ background: COLORS[i % COLORS.length] }}
                />

                <span className="truncate text-[var(--heading)]">
                  {item.name}
                </span>
              </span>

              <span className="shrink-0 font-semibold text-[var(--heading)]">
                {item.value}%
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
