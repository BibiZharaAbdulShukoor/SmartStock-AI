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

export default function PerformanceChart({ data }) {
  return (
    <section className="card p-5">
      <div className="mb-5">
        <h2 className="font-bold text-[var(--heading)]">Monthly Performance</h2>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          Completed tasks, orders and rentals within the selected period
        </p>
      </div>

      {!data.some((item) => item.tasks + item.orders + item.rentals > 0) ? (
        <p className="py-12 text-center text-sm text-[var(--text-secondary)]">
          No dated performance records are available for this chart yet.
        </p>
      ) : (
        <div className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
              <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: "var(--text-secondary)", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis allowDecimals={false} tick={{ fill: "var(--text-secondary)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey="tasks" name="Tasks" fill="var(--primary)" radius={[5, 5, 0, 0]} />
              <Bar dataKey="orders" name="Orders" fill="var(--champagne)" radius={[5, 5, 0, 0]} />
              <Bar dataKey="rentals" name="Rentals" fill="#b9a58a" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}
