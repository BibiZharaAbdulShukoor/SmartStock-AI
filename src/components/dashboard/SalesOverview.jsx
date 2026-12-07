import { TrendingUp, BarChart3 } from "lucide-react";
import { formatCurrency } from "../../services/dashboard/dashboardService";

function SalesOverview({ data = [], totalRevenue = 0, monthlyRevenue = 0 }) {
  const chartWidth = 700;
  const chartHeight = 210;

  const left = 42;
  const right = 690;
  const top = 15;
  const bottom = 170;

  const values = data.map((item) => Number(item.revenue) || 0);

  const maxRevenue = Math.max(...values, 1);
  const step = Math.ceil(maxRevenue / 4);

  const points = data.map((item, index) => {
    const x =
      data.length > 1
        ? left + (index / (data.length - 1)) * (right - left)
        : (left + right) / 2;

    const revenue = Number(item.revenue) || 0;
    const y = bottom - (revenue / (maxRevenue || 1)) * (bottom - top);

    return { x, y, revenue, month: item.month };
  });

  const linePath = points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`)
    .join(" ");

  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x} ${bottom} L ${points[0].x} ${bottom} Z`
      : "";

  return (
    <div
      className="h-full w-full rounded-2xl border p-4 shadow-sm transition-colors duration-300 sm:p-5"
      style={{
        backgroundColor: "var(--surface)",
        borderColor: "var(--border)",
        boxShadow: "var(--shadow)",
      }}
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <div
              className="rounded-lg p-2"
              style={{
                backgroundColor: "var(--light-beige)",
                color: "var(--primary)",
              }}
            >
              <BarChart3 size={19} />
            </div>

            <h2
              className="text-base font-bold"
              style={{ color: "var(--heading)" }}
            >
              Sales Overview
            </h2>
          </div>

          <p
            className="mt-1 text-xs"
            style={{ color: "var(--text-secondary)" }}
          >
            Monthly revenue performance
          </p>
        </div>

        <span
          className="rounded-lg px-3 py-2 text-xs font-semibold"
          style={{
            backgroundColor: "var(--light-beige)",
            color: "var(--primary)",
          }}
        >
          This Year
        </span>
      </div>

      {/* Revenue Summary */}
      <div className="mt-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
            Total Revenue
          </p>

          <h3
            className="mt-1 text-2xl font-bold sm:text-3xl"
            style={{ color: "var(--heading)" }}
          >
            {formatCurrency(totalRevenue)}
          </h3>
        </div>

        <div className="flex items-center gap-2 pb-1">
          <TrendingUp size={16} style={{ color: "var(--primary)" }} />

          <span
            className="text-sm font-semibold"
            style={{ color: "var(--primary)" }}
          >
            {formatCurrency(monthlyRevenue)}
          </span>

          <span className="text-xs" style={{ color: "var(--text-secondary)" }}>
            This Month
          </span>
        </div>
      </div>

      {/* Chart */}
      <div className="mt-6 w-full overflow-hidden">
        {data.length > 0 ? (
          <svg
            viewBox={`0 0 ${chartWidth} ${chartHeight}`}
            className="h-auto w-full"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient
                id="salesAreaGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  style={{
                    stopColor: "var(--primary)",
                    stopOpacity: 0.35,
                  }}
                />

                <stop
                  offset="100%"
                  style={{
                    stopColor: "var(--primary)",
                    stopOpacity: 0.02,
                  }}
                />
              </linearGradient>
            </defs>

            {/* Horizontal Grid Lines */}
            {[0, 1, 2, 3, 4].map((index) => {
              const y = top + (index / 4) * (bottom - top);
              const value = step * (4 - index);

              return (
                <g key={index}>
                  <line
                    x1={left}
                    y1={y}
                    x2={right}
                    y2={y}
                    stroke="var(--border)"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />

                  <text
                    x="32"
                    y={y + 4}
                    textAnchor="end"
                    fill="var(--text-secondary)"
                    fontSize="10"
                  >
                    {value >= 1000 ? `${Math.round(value / 1000)}k` : value}
                  </text>
                </g>
              );
            })}

            {/* Area */}
            <path d={areaPath} fill="url(#salesAreaGradient)" />

            {/* Revenue Line */}
            <path
              d={linePath}
              fill="none"
              stroke="var(--primary)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Data Points */}
            {points.map((point, index) => (
              <g key={index}>
                <circle
                  cx={point.x}
                  cy={point.y}
                  r="5"
                  fill="var(--primary)"
                  stroke="var(--surface)"
                  strokeWidth="2"
                />

                <title>
                  {point.month}: {formatCurrency(point.revenue)}
                </title>
              </g>
            ))}

            {/* Month Labels */}
            {points.map((point, index) => (
              <text
                key={index}
                x={point.x}
                y="195"
                textAnchor="middle"
                fill="var(--text-secondary)"
                fontSize="10"
              >
                {point.month}
              </text>
            ))}
          </svg>
        ) : (
          <div
            className="flex h-[210px] items-center justify-center text-sm"
            style={{ color: "var(--text-secondary)" }}
          >
            No sales data available.
          </div>
        )}
      </div>
    </div>
  );
}

export default SalesOverview;
