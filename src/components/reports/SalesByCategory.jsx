import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { Tags } from "lucide-react";

const COLORS = [
  "var(--primary)",
  "var(--champagne)",
  "#8fa18a",
  "#c7b5a5",
  "#d7dcd2",
];

export default function SalesByCategory({
  onCategoryClick,
  category = "All Categories",
  data: sourceData = [],
}) {
  const selectedData =
    category === "All Categories"
      ? sourceData
      : sourceData.filter((x) => x.name === category);
  const total = selectedData.reduce(
    (sum, item) => sum + Number(item.amount || 0),
    0,
  );
  const totalAll = sourceData.reduce(
    (sum, item) => sum + Number(item.amount || 0),
    0,
  );
  const chartData = selectedData.map((item) => ({
    ...item,
    value: category === "All Categories" ? item.value : 100,
  }));
  return (
    <section className="min-w-0 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--shadow)] sm:p-5">
      <div className="mb-3 flex items-center gap-2">
        <Tags size={18} className="shrink-0 text-[var(--primary)]" />
        <h2 className="font-bold text-[var(--heading)]">Sales by Category</h2>
      </div>
      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] items-center gap-2">
        <div className="relative mx-auto h-[170px] w-full min-w-0 max-w-[180px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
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
                {chartData.map((entry, i) => (
                  <Cell
                    key={entry.name}
                    fill={
                      COLORS[
                        sourceData.findIndex((x) => x.name === entry.name) %
                          COLORS.length
                      ]
                    }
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
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <strong className="text-base font-bold text-[var(--heading)] sm:text-lg">
              ${total.toLocaleString()}
            </strong>
            <span className="text-[10px] text-[var(--text-secondary)]">
              {category === "All Categories" ? "Total Sales" : "Category Sales"}
            </span>
          </div>
        </div>
        <div className="min-w-0 space-y-3">
          {sourceData.map((item, i) => (
            <button
              type="button"
              key={item.name}
              onClick={() => onCategoryClick?.(item.name)}
              className={`flex w-full min-w-0 items-center justify-between gap-2 text-left text-xs hover:text-[var(--primary)] ${category !== "All Categories" && category !== item.name ? "opacity-40" : ""}`}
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
                {category === "All Categories"
                  ? item.value
                  : category === item.name
                    ? "100%"
                    : `${Math.round((item.amount / totalAll) * 100)}%`}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
