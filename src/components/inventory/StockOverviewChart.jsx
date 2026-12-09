
import { useMemo, useState } from "react";
import {
  TrendingUp,
  TrendingDown,
  Activity,
  CalendarDays,
} from "lucide-react";

// Available chart time ranges.
const timeRanges = [
  { label: "7D", days: 7 },
  { label: "30D", days: 30 },
  { label: "3M", days: 90 },
  { label: "1Y", days: 365 },
];

// Format dates for chart labels.
function formatDate(date) {
  if (!date) return "";

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

// Stock Overview Chart Component.
function StockOverviewChart({ stockHistory = [] }) {

  const [selectedRange, setSelectedRange] = useState(30);

  // Prepare daily stock movement data.
  const chartData = useMemo(() => {
    const today = new Date();
    const result = [];

    for (let i = selectedRange - 1; i >= 0; i--) {

      const date = new Date(today);
      date.setHours(0, 0, 0, 0);
      date.setDate(today.getDate() - i);

      const nextDate = new Date(date);
      nextDate.setDate(date.getDate() + 1);

      const dailyMovement = stockHistory
        .filter((record) => {

          const recordDate = new Date(record.date);

          return (
            !Number.isNaN(recordDate.getTime()) &&
            recordDate >= date &&
            recordDate < nextDate
          );
        })
        .reduce(
          (total, record) =>
            total + (Number(record.changedQuantity) || 0),
          0
        );

      result.push({
        date,
        movement: dailyMovement,
      });
    }

    return result;

  }, [stockHistory, selectedRange]);


  // Calculate chart coordinates.
  const chartGeometry = useMemo(() => {

    const values = chartData.map((item) => item.movement);

    const minValue = Math.min(0, ...values);
    const maxValue = Math.max(0, ...values);

    const range = maxValue - minValue || 1;

    const points = chartData.map((item, index) => {

      const x =
        (index / Math.max(chartData.length - 1, 1)) * 560 + 20;

      const y =
        145 - ((item.movement - minValue) / range) * 115;

      return { x, y };
    });

    const zeroY =
      145 - ((0 - minValue) / range) * 115;

    const line = points
      .map((point) => `${point.x},${point.y}`)
      .join(" ");

    const area = points.length
      ? `M ${points[0].x} ${zeroY}
         L ${points.map((point) => `${point.x} ${point.y}`).join(" L ")}
         L ${points[points.length - 1].x} ${zeroY} Z`
      : "";

    return {
      line,
      area,
      zeroY,
      lastPoint: points[points.length - 1],
    };

  }, [chartData]);


  // Calculate summary values.
  const totalMovement = chartData.reduce(
    (total, item) => total + item.movement,
    0
  );

  const hasMovements = chartData.some(
    (item) => item.movement !== 0
  );

  const firstDate = chartData[0]?.date;
  const lastDate = chartData[chartData.length - 1]?.date;

  const isPositive = totalMovement >= 0;


  return (

    <section className="
      relative
      overflow-hidden
      rounded-2xl
      border
      border-[var(--border)]
      bg-[var(--surface)]
      p-5
      shadow-[0_4px_20px_rgba(75,45,25,0.045)]
      transition-all
      duration-300
      hover:shadow-[0_10px_30px_rgba(75,45,25,0.08)]
      sm:p-6
    ">

      {/* Decorative background */}
      <div className="
        pointer-events-none
        absolute
        -right-16
        -top-16
        h-48
        w-48
        rounded-full
        bg-[#5F6F5C]
        opacity-[0.035]
        blur-3xl
      " />


      {/* Chart Header */}
      <div className="
        relative
        mb-6
        flex
        flex-wrap
        items-start
        justify-between
        gap-4
      ">

        <div>

          <div className="flex items-center gap-2">

            <div className="
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-xl
              bg-[var(--light-beige)]
              text-[var(--primary)]
            ">
              <Activity size={19} />
            </div>

            <div>
              <h2 className="
                text-lg
                font-bold
                text-[var(--heading)]
              ">
                Stock Overview
              </h2>

              <p className="
                mt-0.5
                text-xs
                text-[var(--text-secondary)]
              ">
                Daily net stock movements
              </p>
            </div>

          </div>

        </div>


        {/* Time Range Selector */}
        <div className="
          flex
          items-center
          gap-1
          rounded-xl
          border
          border-[var(--border)]
          bg-[var(--background)]
          p-1
        ">

          {timeRanges.map((range) => (

            <button
              key={range.days}
              type="button"
              onClick={() => setSelectedRange(range.days)}
              aria-pressed={selectedRange === range.days}
              className={`
                rounded-lg
                px-3
                py-2
                text-xs
                font-semibold
                transition-all
                duration-200
                ${
                  selectedRange === range.days
                    ? "bg-[var(--primary)] text-white shadow-sm"
                    : "text-[var(--text-secondary)] hover:text-[var(--heading)]"
                }
              `}
            >
              {range.label}
            </button>

          ))}

        </div>

      </div>


      {/* Movement Summary */}
      <div className="
        relative
        mb-5
        flex
        flex-wrap
        items-center
        justify-between
        gap-4
      ">

        <div>

          <p className="
            mb-1
            text-xs
            font-medium
            text-[var(--text-secondary)]
          ">
            Net Quantity Change
          </p>

          <div className="flex items-center gap-2">

            <h3 className="
              text-3xl
              font-bold
              tracking-tight
              text-[var(--heading)]
            ">
              {totalMovement > 0 ? "+" : ""}
              {totalMovement.toLocaleString("en-US")}
            </h3>

            <span className={`
              flex
              items-center
              gap-1
              rounded-full
              px-2
              py-1
              text-xs
              font-semibold
              ${
                isPositive
                  ? "bg-[#E9F3E8] text-[#56845A]"
                  : "bg-[#F8E7E3] text-[#A65B50]"
              }
            `}>
              {isPositive
                ? <TrendingUp size={13} />
                : <TrendingDown size={13} />
              }

              {isPositive ? "Increase" : "Decrease"}
            </span>

          </div>

        </div>


        <div className="
          flex
          items-center
          gap-2
          text-xs
          text-[var(--text-secondary)]
        ">
          <CalendarDays size={15} />

          <span>
            {selectedRange} days period
          </span>
        </div>

      </div>


      {/* Chart Area */}
      <div className="relative w-full overflow-hidden">

        <svg
          viewBox="0 0 600 180"
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label="Daily stock movement chart"
        >

          <defs>

            {/* Sage gradient under chart line */}
            <linearGradient
              id="stockChartGradient"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="0%"
                stopColor="#5F6F5C"
                stopOpacity="0.28"
              />

              <stop
                offset="100%"
                stopColor="#5F6F5C"
                stopOpacity="0.01"
              />
            </linearGradient>

          </defs>


          {/* Horizontal Grid Lines */}
          {[30, 65, 100, 135].map((y) => (

            <line
              key={y}
              x1="20"
              y1={y}
              x2="580"
              y2={y}
              stroke="currentColor"
              strokeOpacity="0.10"
              strokeDasharray="4 6"
            />

          ))}


          {/* Zero Reference Line */}
          <line
            x1="20"
            y1={chartGeometry.zeroY}
            x2="580"
            y2={chartGeometry.zeroY}
            stroke="currentColor"
            strokeOpacity="0.20"
            strokeDasharray="3 4"
          />


          {/* Gradient Chart Area */}
          {hasMovements && (

            <path
              d={chartGeometry.area}
              fill="url(#stockChartGradient)"
            />

          )}


          {/* Sage Chart Line */}
          {hasMovements && (

            <polyline
              points={chartGeometry.line}
              fill="none"
              stroke="#5F6F5C"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

          )}


          {/* Last Data Point */}
          {hasMovements && chartGeometry.lastPoint && (

            <g>

              <circle
                cx={chartGeometry.lastPoint.x}
                cy={chartGeometry.lastPoint.y}
                r="9"
                fill="#5F6F5C"
                fillOpacity="0.15"
              />

              <circle
                cx={chartGeometry.lastPoint.x}
                cy={chartGeometry.lastPoint.y}
                r="4.5"
                fill="#5F6F5C"
                stroke="var(--surface)"
                strokeWidth="2"
              />

            </g>

          )}

        </svg>

      </div>


      {/* Date Labels */}
      <div className="
        mt-2
        flex
        justify-between
        border-t
        border-[var(--border)]
        pt-3
        text-[11px]
        font-medium
        text-[var(--text-secondary)]
      ">

        <span>{formatDate(firstDate)}</span>

        <span>{formatDate(lastDate)}</span>

      </div>


      {/* Empty State */}
      {!hasMovements && (

        <div className="
          mt-4
          rounded-xl
          bg-[var(--background)]
          px-4
          py-5
          text-center
        ">

          <Activity
            size={25}
            className="mx-auto mb-2 text-[var(--text-secondary)]"
          />

          <p className="
            text-sm
            font-medium
            text-[var(--heading)]
          ">
            No Stock Movements Yet
          </p>

          <p className="
            mt-1
            text-xs
            text-[var(--text-secondary)]
          ">
            Stock changes will appear here when inventory is updated.
          </p>

        </div>

      )}

    </section>

  );

}

export default StockOverviewChart;

