import { useEffect, useMemo, useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import {
  getCustomers,
  subscribeCustomers,
} from "../../data/customerStore";

// Available chart date ranges
const ranges = ["7 Days", "30 Days", "3 Months", "1 Year"];

// Format date as YYYY-MM-DD using local date values
const formatDateKey = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

// Get a date without its time portion
const startOfDay = (date) => {
  const result = new Date(date);
  result.setHours(0, 0, 0, 0);
  return result;
};

// Create chart data from real customer registration dates
const calculateRegistrationData = (customers, selectedRange) => {
  const today = startOfDay(new Date());
  const data = [];

  // Count registrations by date
  const registrations = {};

  customers.forEach((customer) => {
    // Archived customers are not included in customer analytics
    if (customer.status === "Archived") return;

    if (!customer.joinDate) return;

    const registrationDate = startOfDay(
      new Date(`${customer.joinDate}T00:00:00`)
    );

    if (Number.isNaN(registrationDate.getTime())) return;

    const dateKey = formatDateKey(registrationDate);

    registrations[dateKey] = (registrations[dateKey] || 0) + 1;
  });

  // 7 Days: Show each of the last seven days
  if (selectedRange === "7 Days") {
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);

      const dateKey = formatDateKey(date);

      data.push({
        date: date.toLocaleDateString("en-US", {
          weekday: "short",
        }),
        customers: registrations[dateKey] || 0,
      });
    }
  }

  // 30 Days: Show the last 30 days grouped into weeks
  if (selectedRange === "30 Days") {
    for (let week = 3; week >= 0; week--) {
      const endDate = new Date(today);
      endDate.setDate(today.getDate() - week * 7);

      const startDate = new Date(endDate);
      startDate.setDate(endDate.getDate() - 6);

      if (week === 3) {
        startDate.setDate(today.getDate() - 29);
      }

      let count = 0;

      Object.entries(registrations).forEach(([dateKey, value]) => {
        const registrationDate = startOfDay(
          new Date(`${dateKey}T00:00:00`)
        );

        if (
          registrationDate >= startDate &&
          registrationDate <= endDate &&
          registrationDate <= today
        ) {
          count += value;
        }
      });

      data.push({
        date: `Week ${4 - week}`,
        customers: count,
      });
    }
  }

  // 3 Months: Show the current month and previous two months
  if (selectedRange === "3 Months") {
    for (let i = 2; i >= 0; i--) {
      const monthDate = new Date(
        today.getFullYear(),
        today.getMonth() - i,
        1
      );

      const year = monthDate.getFullYear();
      const month = monthDate.getMonth();

      let count = 0;

      Object.entries(registrations).forEach(([dateKey, value]) => {
        const registrationDate = new Date(`${dateKey}T00:00:00`);

        if (
          registrationDate.getFullYear() === year &&
          registrationDate.getMonth() === month
        ) {
          count += value;
        }
      });

      data.push({
        date: monthDate.toLocaleDateString("en-US", {
          month: "short",
        }),
        customers: count,
      });
    }
  }

  // 1 Year: Show the current month and previous eleven months
  if (selectedRange === "1 Year") {
    for (let i = 11; i >= 0; i--) {
      const monthDate = new Date(
        today.getFullYear(),
        today.getMonth() - i,
        1
      );

      const year = monthDate.getFullYear();
      const month = monthDate.getMonth();

      let count = 0;

      Object.entries(registrations).forEach(([dateKey, value]) => {
        const registrationDate = new Date(`${dateKey}T00:00:00`);

        if (
          registrationDate.getFullYear() === year &&
          registrationDate.getMonth() === month
        ) {
          count += value;
        }
      });

      data.push({
        date: monthDate.toLocaleDateString("en-US", {
          month: "short",
        }),
        customers: count,
      });
    }
  }

  return data;
};

function CustomerOverview() {
  const [selectedRange, setSelectedRange] = useState("30 Days");

  // Read the latest customer data from LocalStorage-backed store
  const [customers, setCustomers] = useState(() => getCustomers());

  // Subscribe to customer changes
  useEffect(() => {
    const updateCustomers = () => {
      setCustomers(getCustomers());
    };

    return subscribeCustomers(updateCustomers);
  }, []);

  // Calculate chart data whenever customers or range changes
  const chartData = useMemo(
    () => calculateRegistrationData(customers, selectedRange),
    [customers, selectedRange]
  );

  // Calculate total registrations in selected period
  const totalRegistrations = chartData.reduce(
    (total, item) => total + item.customers,
    0
  );

  return (
    <section className="min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
      {/* Chart Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[var(--heading)]">
            Customer Registration Overview
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Track real customer registrations over time.
          </p>
        </div>

        {/* Date Range Filters */}
        <div className="flex flex-wrap gap-2">
          {ranges.map((range) => (
            <button
              key={range}
              type="button"
              onClick={() => setSelectedRange(range)}
              className={`rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                selectedRange === range
                  ? "bg-[var(--primary)] text-white"
                  : "border border-[var(--border)] text-[var(--text-secondary)] hover:bg-[var(--light-beige)]"
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Registration Total */}
      <div className="mb-4">
        <p className="text-sm text-[var(--text-secondary)]">
          Registrations in selected period
        </p>
        <p className="mt-1 text-2xl font-bold text-[var(--heading)]">
          {totalRegistrations.toLocaleString()}
        </p>
      </div>

      {/* Real Registration Area Chart */}
      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient
                id="customerRegistrationGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="var(--primary)"
                  stopOpacity={0.3}
                />
                <stop
                  offset="95%"
                  stopColor="var(--primary)"
                  stopOpacity={0.02}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              stroke="var(--border)"
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "var(--text-secondary)", fontSize: 12 }}
              dy={10}
            />

            <YAxis
              allowDecimals={false}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "var(--text-secondary)", fontSize: 12 }}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "12px",
                color: "var(--heading)",
              }}
              formatter={(value) => [
                `${value} customers`,
                "New Registrations",
              ]}
            />

            <Area
              type="monotone"
              dataKey="customers"
              name="New Customers"
              stroke="var(--primary)"
              strokeWidth={3}
              fill="url(#customerRegistrationGradient)"
              activeDot={{ r: 6 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export default CustomerOverview;

