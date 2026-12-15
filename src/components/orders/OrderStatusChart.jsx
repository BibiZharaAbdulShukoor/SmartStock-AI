import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// نمایش وضعیت سفارش‌ها در نمودار دایره‌ای
const OrderStatusChart = ({ orders = [], onStatusSelect }) => {
  // گروه‌بندی وضعیت‌های سفارش
  const statusGroups = [
    {
      name: "Completed",
      filterStatus: "Completed",
      color: "var(--primary)",
      statuses: ["Completed", "Delivered"],
    },
    {
      name: "Pending",
      filterStatus: "Pending",
      color: "var(--champagne)",
      statuses: ["Pending", "Confirmed", "Processing", "Shipped"],
    },
    {
      name: "Cancelled",
      filterStatus: "Cancelled",
      color: "#C47D75",
      statuses: ["Cancelled"],
    },
    {
      name: "Returned",
      filterStatus: "Returned",
      color: "#8D9B8B",
      statuses: ["Returned"],
    },
  ];

  // محاسبه تعداد سفارش‌ها در هر گروه
  const chartData = statusGroups.map((group) => ({
    name: group.name,
    filterStatus: group.filterStatus,
    value: orders.filter((order) =>
      group.statuses.includes(order.orderStatus)
    ).length,
    color: group.color,
  }));

  const totalOrders = chartData.reduce(
    (total, item) => total + item.value,
    0
  );

  // نمایش Tooltip هنگام حرکت روی نمودار
  const CustomTooltip = ({ active, payload }) => {
    if (!active || !payload?.length) return null;

    const item = payload[0].payload;

    return (
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 shadow-lg">
        <p className="text-sm font-semibold text-[var(--heading)]">
          {item.name}
        </p>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Orders: {item.value}
        </p>
        <p className="text-sm font-medium text-[var(--primary)]">
          {totalOrders > 0
            ? `${((item.value / totalOrders) * 100).toFixed(1)}%`
            : "0%"}
        </p>
      </div>
    );
  };

  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
      {/* Chart Header */}
      <div className="mb-5">
        <h3 className="text-base font-semibold text-[var(--heading)]">
          Orders by Status
        </h3>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Overview of order statuses
        </p>
      </div>

      {/* Chart */}
      {totalOrders === 0 ? (
        <div className="flex h-[260px] items-center justify-center">
          <p className="text-sm text-[var(--text-secondary)]">
            No order data available.
          </p>
        </div>
      ) : (
        <>
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="45%"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={3}
                  stroke="none"
                  onClick={(data) =>
                    onStatusSelect?.(data?.filterStatus || data?.name)
                  }
                  style={{ cursor: "pointer", outline: "none" }}
                >
                  {chartData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>

                <Tooltip content={<CustomTooltip />} />

                <Legend
                  verticalAlign="bottom"
                  align="center"
                  iconType="circle"
                  wrapperStyle={{
                    fontSize: "12px",
                    color: "var(--text-secondary)",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Total Orders */}
          <div className="mt-2 text-center">
            <p className="text-2xl font-bold text-[var(--heading)]">
              {totalOrders.toLocaleString()}
            </p>
            <p className="text-xs text-[var(--text-secondary)]">
              Total Orders
            </p>
          </div>
        </>
      )}
    </section>
  );
};

export default OrderStatusChart;
