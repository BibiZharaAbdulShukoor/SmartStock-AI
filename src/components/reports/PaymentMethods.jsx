import { CreditCard } from "lucide-react";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

import { paymentData } from "../../data/reportData";

const COLORS = ["var(--primary)", "var(--champagne)", "#8fa18a", "#c7b5a5"];

export default function PaymentMethods() {
  return (
    <section className="min-w-0 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--shadow)] sm:p-5">
      {/* Header */}
      <div className="mb-3 flex items-center gap-2">
        <CreditCard size={18} className="shrink-0 text-[var(--primary)]" />

        <h2 className="font-bold text-[var(--heading)]">Payment Methods</h2>
      </div>

      {/* Chart & Legend */}
      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] items-center gap-2">
        {/* Donut Chart */}
        <div className="relative mx-auto h-[170px] w-full min-w-0 max-w-[180px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={paymentData}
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
                {paymentData.map((p, i) => (
                  <Cell key={p.name} fill={COLORS[i % COLORS.length]} />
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
              Paid Amount
            </span>
          </div>
        </div>

        {/* Payment Legend */}
        <div className="min-w-0 space-y-3">
          {paymentData.map((item, i) => (
            <div
              key={item.name}
              className="flex min-w-0 items-start justify-between gap-2 text-xs"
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
                {item.value}%
                <small className="block font-normal text-[var(--text-secondary)]">
                  {item.transactions} transactions
                </small>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
