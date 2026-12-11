import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";
import {
  getCustomers,
  subscribeCustomers,
} from "../../data/customerStore";

// Segment colors
const segmentColors = {
  Regular: "#71866d",
  VIP: "#a5b69d",
  New: "#c5d0bd",
  Inactive: "#b9b6aa",
};

// Calculate real customer segment statistics
const calculateSegments = (customers) => {
  const visibleCustomers = customers.filter(
    (customer) => customer.status !== "Archived"
  );

  const segmentNames = ["Regular", "VIP", "New", "Inactive"];
  const totalCustomers = visibleCustomers.length;

  return segmentNames.map((name) => {
    const count = visibleCustomers.filter(
      (customer) => customer.segment === name
    ).length;

    const percentage =
      totalCustomers > 0
        ? (count / totalCustomers) * 100
        : 0;

    return {
      name,
      value: count,
      percentage,
      color: segmentColors[name],
    };
  });
};

function CustomerSegments() {
  // Load real customer data
  const [customers, setCustomers] = useState(() => getCustomers());

  // Update chart whenever customer data changes
  useEffect(() => {
    const updateCustomers = () => {
      setCustomers(getCustomers());
    };

    return subscribeCustomers(updateCustomers);
  }, []);

  // Calculate segment statistics
  const segmentData = calculateSegments(customers);

  return (
    <section className="min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
      {/* Chart Header */}
      <div className="mb-5">
        <h2 className="text-lg font-bold text-[var(--heading)]">
          Customer Segments
        </h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Real customer distribution by segment.
        </p>
      </div>

      {/* Pie Chart */}
      <div className="h-[260px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={segmentData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={65}
              outerRadius={100}
              paddingAngle={3}
              stroke="none"
              label={({ payload }) =>
                payload.value > 0
                  ? `${payload.percentage.toFixed(0)}%`
                  : ""
              }
              labelLine={false}
            >
              {segmentData.map((segment) => (
                <Cell
                  key={segment.name}
                  fill={segment.color}
                />
              ))}
            </Pie>

            <Tooltip
              formatter={(value, name) => {
                const segment = segmentData.find(
                  (item) => item.name === name
                );

                return [
                  `${value} customers (${segment?.percentage.toFixed(1) || 0}%)`,
                  name,
                ];
              }}
              contentStyle={{
                backgroundColor: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "12px",
                color: "var(--heading)",
              }}
            />

            <Legend
              verticalAlign="bottom"
              iconType="circle"
              formatter={(value) => (
                <span className="text-xs text-[var(--text-secondary)]">
                  {value}
                </span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Real Segment Details */}
      <div className="mt-5 grid grid-cols-2 gap-3">
        {segmentData.map((segment) => (
          <div
            key={segment.name}
            className="flex items-center justify-between gap-2 rounded-xl bg-[var(--background)] p-3"
          >
            <div className="flex min-w-0 items-center gap-2">
              <span
                className="h-3 w-3 shrink-0 rounded-full"
                style={{ backgroundColor: segment.color }}
              />
              <span className="truncate text-sm text-[var(--text-secondary)]">
                {segment.name}
              </span>
            </div>

            <div className="text-right">
              <p className="text-sm font-semibold text-[var(--heading)]">
                {segment.value}
              </p>
              <p className="text-xs text-[var(--text-secondary)]">
                {segment.percentage.toFixed(1)}%
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CustomerSegments;
