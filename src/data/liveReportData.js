import { initialOrders } from "./orders";
import { rentals as initialRentals } from "./rentals";
import initialDresses from "./initialDresses";
import { customers as initialCustomers } from "./customers";

const read = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    const value = JSON.parse(raw);
    return Array.isArray(value) ? value : fallback;
  } catch {
    return fallback;
  }
};
const money = (n) => `$${Number(n || 0).toLocaleString()}`;
const dateOf = (item) =>
  item.orderDate || item.createdAt || item.reservationDate || item.date || "";
const withinPeriod = (item, period) => {
  const date = new Date(dateOf(item));
  if (Number.isNaN(date.getTime())) return true;
  const now = new Date();
  const days =
    period === "7 Days"
      ? 7
      : period === "30 Days"
        ? 30
        : period === "3 Months"
          ? 90
          : 365;
  const start = new Date(now);
  start.setDate(now.getDate() - days);
  start.setHours(0, 0, 0, 0);
  return date >= start && date <= now;
};
export function getLiveReportData(period = "30 Days") {
  const orders = read("smartstock_orders", initialOrders);
  const rentals = read("smartstock_rentals", initialRentals);
  const dresses = read("smartstock_dresses", initialDresses);
  const customers = read("smartstock_customers", initialCustomers);
  const periodOrders = orders.filter((o) => withinPeriod(o, period));
  const periodRentals = rentals.filter((r) => withinPeriod(r, period));
  const paidOrders = periodOrders.filter((o) =>
    ["Paid", "Completed", "Refunded"].includes(o.paymentStatus),
  );
  const salesRevenue = paidOrders.reduce(
    (s, o) => s + Number(o.total ?? o.subtotal ?? 0),
    0,
  );
  const rentalRevenue = periodRentals
    .filter((r) =>
      ["Paid", "Partial", "Completed", "Returned"].includes(
        r.payment || r.paymentStatus,
      ),
    )
    .reduce((s, r) => s + Number(r.fee || r.total || 0), 0);
  const allTransactions = [
    ...periodOrders.map((o) => ({
      id: o.orderNumber || o.id,
      customer: o.customerName || o.customer || "Unknown",
      type: "Sale",
      amount: Number(o.total ?? o.subtotal ?? 0),
      status: o.orderStatus || o.status || o.paymentStatus || "Pending",
      date: dateOf(o),
      payment: o.paymentMethod || o.payment || "Unknown",
      category:
        (o.items || [])
          .map(
            (i) =>
              dresses.find((d) => String(d.id) === String(i.dressId))?.category,
          )
          .find(Boolean) || "Other",
      items: o.items || [],
    })),
    ...periodRentals.map((r) => ({
      id: r.id,
      customer: r.customerName || r.customer || "Unknown",
      type: "Rental",
      amount: Number(r.fee || r.total || 0),
      status: r.status || "Pending",
      date: dateOf(r),
      payment: r.payment || r.paymentStatus || "Unknown",
      category: dresses.find((d) => d.name === r.dress)?.category || "Other",
      items: [{ dressName: r.dress, quantity: 1, price: Number(r.fee || 0) }],
    })),
  ].sort((a, b) => new Date(b.date) - new Date(a.date));
  const categoryTotals = {};
  const dressTotals = {};
  periodOrders.forEach((o) =>
    (o.items || []).forEach((i) => {
      const dress = dresses.find(
        (d) => String(d.id) === String(i.dressId) || d.name === i.dressName,
      );
      const category = dress?.category || "Other";
      const value = Number(i.price || 0) * Number(i.quantity || 1);
      categoryTotals[category] = (categoryTotals[category] || 0) + value;
      const name = i.dressName || dress?.name || "Unknown Dress";
      dressTotals[name] = (dressTotals[name] || 0) + Number(i.quantity || 1);
    }),
  );
  const categorySum =
    Object.values(categoryTotals).reduce((s, v) => s + v, 0) || 1;
  const categoryData = Object.entries(categoryTotals).map(([name, amount]) => ({
    name,
    amount,
    value: Math.round((amount / categorySum) * 100),
  }));
  const topDresses = Object.entries(dressTotals)
    .map(([name, sales]) => ({
      id: name,
      name,
      sales,
      category: dresses.find((d) => d.name === name)?.category || "Other",
      price: money(dresses.find((d) => d.name === name)?.price || 0),
      color: "from-slate-700 to-slate-950",
      initials: name
        .split(/\s+/)
        .map((x) => x[0])
        .join("")
        .slice(0, 2),
    }))
    .sort((a, b) => b.sales - a.sales)
    .slice(0, 5);
  const paymentTotals = {};
  paidOrders.forEach((o) => {
    const method = o.paymentMethod || "Unknown";
    paymentTotals[method] =
      (paymentTotals[method] || 0) + Number(o.total ?? o.subtotal ?? 0);
  });
  const paymentSum =
    Object.values(paymentTotals).reduce((s, v) => s + v, 0) || 1;
  const paymentData = Object.entries(paymentTotals).map(([name, amount]) => ({
    name,
    amount,
    value: Math.round((amount / paymentSum) * 100),
    transactions: paidOrders.filter(
      (o) => (o.paymentMethod || "Unknown") === name,
    ).length,
  }));
  const inventoryData = [
    {
      label: "In Stock",
      count: dresses.filter((d) => Number(d.quantity) > 5).length,
    },
    {
      label: "Low Stock",
      count: dresses.filter(
        (d) => Number(d.quantity) > 0 && Number(d.quantity) <= 5,
      ).length,
    },
    {
      label: "Out of Stock",
      count: dresses.filter((d) => Number(d.quantity) <= 0).length,
    },
  ];
  const inventoryTotal = inventoryData.reduce((s, x) => s + x.count, 0) || 1;
  inventoryData.forEach(
    (x) => (x.value = Math.round((x.count / inventoryTotal) * 100)),
  );
  const chartMap = {};
  periodOrders.forEach((o) => {
    const date = new Date(dateOf(o));
    if (!Number.isNaN(date.getTime())) {
      const key = date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      });
      chartMap[key] ||= { date: key, sales: 0, orders: 0 };
      chartMap[key].sales += Number(o.total ?? o.subtotal ?? 0);
      chartMap[key].orders++;
    }
  });
  const salesData = Object.values(chartMap)
    .sort((a, b) => new Date(a.date + " 2026") - new Date(b.date + " 2026"))
    .slice(-10);
  const customerSpent = {};
  periodOrders.forEach((o) => {
    const name = o.customerName || o.customer || "Unknown";
    customerSpent[name] = (customerSpent[name] || 0) + Number(o.total || 0);
  });
  const uniqueBuyers = Object.keys(customerSpent).length;
  const newCustomers = customers.filter((c) =>
    withinPeriod({ date: c.joinDate }, period),
  ).length;
  const avgOrder = periodOrders.length ? salesRevenue / periodOrders.length : 0;
  const activities = allTransactions
    .slice(0, 6)
    .map((x, i) => ({
      id: x.id || i,
      type: x.type.toLowerCase(),
      title: `${x.type} ${x.id}`,
      description: `${x.customer} · ${money(x.amount)} · ${x.status}`,
      time: x.date ? new Date(x.date).toLocaleDateString() : "—",
    }));
  return {
    orders,
    rentals,
    dresses,
    customers,
    periodOrders,
    periodRentals,
    allTransactions,
    salesRevenue,
    rentalRevenue,
    summary: [
      {
        title: "Total Sales",
        value: money(salesRevenue),
        growth: "—",
        note: "from paid orders",
        icon: "sales",
      },
      {
        title: "Total Orders",
        value: periodOrders.length.toLocaleString(),
        growth: "—",
        note: "orders in selected period",
        icon: "orders",
      },
      {
        title: "Total Rentals",
        value: periodRentals.length.toLocaleString(),
        growth: "—",
        note: "rentals in selected period",
        icon: "rentals",
      },
      {
        title: "Total Customers",
        value: customers.length.toLocaleString(),
        growth: "—",
        note: `${newCustomers} new in period`,
        icon: "customers",
      },
    ],
    categoryData,
    topDresses,
    paymentData,
    inventoryData,
    salesData,
    activities,
    customerInsights: [
      { label: "Total Customers", value: customers.length.toLocaleString() },
      { label: "New Customers", value: newCustomers.toLocaleString() },
      {
        label: "Returning Customers",
        value: `${customers.length ? Math.round((uniqueBuyers / customers.length) * 100) : 0}%`,
      },
      { label: "Average Order Value", value: money(avgOrder) },
    ],
    rentalInsights: [
      { label: "Total Rentals", value: periodRentals.length.toLocaleString() },
      { label: "Rental Revenue", value: money(rentalRevenue) },
      {
        label: "On-time Returns",
        value: `${periodRentals.length ? Math.round((periodRentals.filter((r) => ["Returned", "Completed"].includes(r.status)).length / periodRentals.length) * 100) : 0}%`,
      },
    ],
    revenueMetrics: [
      { label: "Sales Revenue", value: money(salesRevenue) },
      { label: "Rental Revenue", value: money(rentalRevenue) },
      { label: "Operating Costs", value: "—" },
      { label: "Estimated Net Profit", value: "—" },
    ],
  };
}
