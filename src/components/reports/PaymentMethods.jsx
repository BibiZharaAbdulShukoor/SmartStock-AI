import { CreditCard } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

const COLORS = ["var(--primary)", "var(--champagne)", "#8fa18a", "#c7b5a5"];

export default function PaymentMethods({
  payment = "All Methods",
  data: sourceData = [],
}) {
  const data =
    payment === "All Methods"
      ? sourceData
      : sourceData.filter((item) => item.name === payment);

  const amount = data.reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const chartData = data.map((item) => ({
    ...item,
    value: payment === "All Methods" ? Number(item.value || 0) : 100,
  }));

  return (
    <section className="min-w-0 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--shadow)] sm:p-5">
      <div className="mb-3 flex items-center gap-2">
        <CreditCard size={18} className="shrink-0 text-[var(--primary)]" />
        <h2 className="font-bold text-[var(--heading)]">Payment Methods</h2>
      </div>

      {sourceData.length === 0 ? (
        <div className="flex h-[170px] items-center justify-center text-sm text-[var(--text-secondary)]">
          No payment data available.
        </div>
      ) : (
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
                >
                  {chartData.map((item) => (
                    <Cell
                      key={item.name}
                      fill={
                        COLORS[
                          sourceData.findIndex((x) => x.name === item.name) %
                            COLORS.length
                        ]
                      }
                    />
                  ))}
                </Pie>

                <Tooltip
                  formatter={(value, name) => [`${value}%`, name]}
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
                ${amount.toLocaleString()}
              </strong>
              <span className="text-[10px] text-[var(--text-secondary)]">
                Paid Amount
              </span>
            </div>
          </div>

          <div className="min-w-0 space-y-3">
            {sourceData.map((item, i) => (
              <div
                key={item.name}
                className={`flex min-w-0 items-start justify-between gap-2 text-xs ${
                  payment !== "All Methods" && payment !== item.name
                    ? "opacity-40"
                    : ""
                }`}
              >
                <span className="flex min-w-0 items-start gap-2">
                  <i
                    className="mt-0.5 h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ background: COLORS[i % COLORS.length] }}
                  />
                  <span className="min-w-0 break-words text-[var(--heading)]">
                    {item.name}
                  </span>
                </span>

                <span className="shrink-0 text-right font-semibold text-[var(--heading)]">
                  {Number(item.value || 0)}%
                  <small className="block font-normal text-[var(--text-secondary)]">
                    {item.transactions || 0} transactions
                  </small>
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
