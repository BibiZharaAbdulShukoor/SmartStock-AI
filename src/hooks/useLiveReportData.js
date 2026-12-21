import { useEffect, useMemo, useState } from "react";

import { getOrders } from "../services/storage/orderStorage";
import { getDresses } from "../services/storage/dressStorage";
import { getCustomers } from "../data/customerStore";

const readArray = (key, fallback = []) => {
  try {
    const raw = localStorage.getItem(key);

    if (raw === null) return fallback;

    const parsed = JSON.parse(raw);

    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
};

const money = (value) =>
  `$${Number(value || 0).toLocaleString("en-US", {
    maximumFractionDigits: 2,
  })}`;

const dateOf = (row) =>
  row?.orderDate ||
  row?.createdAt ||
  row?.date ||
  row?.reservationDate ||
  row?.pickupDate ||
  "";

const validDate = (value) => {
  if (!value) return null;

  const date = new Date(value);

  return Number.isNaN(date.getTime()) ? null : date;
};

const getDays = (period) => {
  switch (period) {
    case "7 Days":
      return 7;
    case "30 Days":
      return 30;
    case "3 Months":
      return 90;
    case "1 Year":
      return 365;
    default:
      return 30;
  }
};

const withinPeriod = (row, period) => {
  const date = validDate(dateOf(row));

  if (!date) return false;

  const now = new Date();
  const start = new Date(now);

  start.setDate(start.getDate() - getDays(period));
  start.setHours(0, 0, 0, 0);

  const end = new Date(now);
  end.setHours(23, 59, 59, 999);

  return date >= start && date <= end;
};

const displayDate = (value) => {
  const date = validDate(value);

  return date ? date.toLocaleDateString() : "—";
};

const getCustomerName = (row) => {
  if (typeof row?.customer === "string") {
    return row.customer;
  }

  return row?.customerName || row?.customer?.name || row?.name || "—";
};

const getOrderItems = (order) => {
  if (Array.isArray(order?.items) && order.items.length > 0) {
    return order.items;
  }

  if (order?.dressName || order?.dressId) {
    return [
      {
        dressId: order.dressId,
        dressName: order.dressName || "Dress",
        quantity: order.quantity || 1,
        price: order.price || order.total || 0,
        category: order.category,
      },
    ];
  }

  return [];
};

const getDressCategory = (item, dresses) => {
  if (item?.category) return item.category;

  const dress = dresses.find(
    (d) =>
      String(d.id) === String(item?.dressId) ||
      d.name === (item?.dressName || item?.name || item?.item),
  );

  return dress?.category || "Other";
};

const getRentalPayment = (rental) => {
  const payment = String(rental?.payment || "").toLowerCase();

  if (payment === "paid") {
    return Number(rental.fee || rental.total || 0);
  }

  if (payment === "partial") {
    return Number(rental.deposit || 0);
  }

  return 0;
};

export default function useLiveReportData(period = "30 Days") {
  const [snapshot, setSnapshot] = useState(() => ({
    orders: getOrders(),
    rentals: readArray("smartstock_rentals", []),
    customers: getCustomers(),
    dresses: getDresses(),
  }));

  useEffect(() => {
    const refresh = () => {
      setSnapshot({
        orders: getOrders(),
        rentals: readArray("smartstock_rentals", []),
        customers: readArray("smartstock_customers", getCustomers()),
        dresses: getDresses(),
      });
    };

    const events = [
      "storage",
      "smartstock-orders-updated",
      "smartstock:data-updated",
      "smartstock:inventory-updated",
      "smartstock-staff-updated",
    ];

    events.forEach((event) => {
      window.addEventListener(event, refresh);
    });

    const timer = window.setInterval(refresh, 1500);

    return () => {
      events.forEach((event) => {
        window.removeEventListener(event, refresh);
      });

      window.clearInterval(timer);
    };
  }, []);

  return useMemo(() => {
    const orders = snapshot.orders.filter((order) =>
      withinPeriod(order, period),
    );

    const rentals = snapshot.rentals.filter((rental) =>
      withinPeriod(rental, period),
    );

    const customers = snapshot.customers;
    const dresses = snapshot.dresses;

    // -----------------------------
    // SALES
    // -----------------------------

    const paidOrders = orders.filter(
      (order) => String(order.paymentStatus || "").toLowerCase() === "paid",
    );

    const salesTotal = paidOrders.reduce(
      (sum, order) => sum + Number(order.total ?? order.amount ?? 0),
      0,
    );

    // -----------------------------
    // RENTALS
    // -----------------------------

    const activeRentals = rentals.filter(
      (rental) =>
        !["cancelled", "canceled"].includes(
          String(rental.status || "").toLowerCase(),
        ),
    );

    const rentalRevenue = activeRentals.reduce(
      (sum, rental) => sum + getRentalPayment(rental),
      0,
    );

    const rentalTotal = activeRentals.reduce(
      (sum, rental) => sum + Number(rental.fee || rental.total || 0),
      0,
    );

    // -----------------------------
    // SUMMARY CARDS
    // -----------------------------

    const summary = [
      {
        title: "Total Sales",
        value: money(salesTotal),
        growth: "Live",
        note: `${paidOrders.length} paid orders in ${period.toLowerCase()}`,
        icon: "sales",
      },
      {
        title: "Total Orders",
        value: orders.length.toLocaleString(),
        growth: "Live",
        note: `${orders.length} orders in ${period.toLowerCase()}`,
        icon: "orders",
      },
      {
        title: "Total Rentals",
        value: rentals.length.toLocaleString(),
        growth: "Live",
        note: `${rentals.length} reservations in ${period.toLowerCase()}`,
        icon: "rentals",
      },
      {
        title: "Total Customers",
        value: customers.length.toLocaleString(),
        growth: "Live",
        note: "Current customer records",
        icon: "customers",
      },
    ];

    // -----------------------------
    // SALES OVERVIEW
    // -----------------------------

    const trendMap = new Map();

    paidOrders.forEach((order) => {
      const date = validDate(dateOf(order));

      if (!date) return;

      const key = date.toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
      });

      const current = trendMap.get(key) || {
        date: key,
        sales: 0,
        orders: 0,
      };

      current.sales += Number(order.total ?? order.amount ?? 0);
      current.orders += 1;

      trendMap.set(key, current);
    });

    const salesData = [...trendMap.values()].slice(-12);

    // -----------------------------
    // TOP SELLING DRESSES
    // -----------------------------

    const dressSales = new Map();

    orders.forEach((order) => {
      getOrderItems(order).forEach((item) => {
        const name = item.dressName || item.name || item.item || "Dress";

        const quantity = Number(item.quantity || 1);

        const current = dressSales.get(name) || {
          name,
          sales: 0,
          category: getDressCategory(item, dresses),
          id: item.dressId || name,
        };

        current.sales += quantity;

        dressSales.set(name, current);
      });
    });

    const topDresses = [...dressSales.values()]
      .sort((a, b) => b.sales - a.sales)
      .slice(0, 6)
      .map((dress, index) => ({
        ...dress,

        color: [
          "from-emerald-700 to-green-950",
          "from-amber-700 to-yellow-950",
          "from-violet-700 to-indigo-950",
        ][index % 3],

        initials: dress.name
          .split(/\s+/)
          .map((word) => word[0])
          .join("")
          .slice(0, 2),
      }));

    // -----------------------------
    // CATEGORY PERFORMANCE
    // -----------------------------

    const categoryMap = new Map();

    orders.forEach((order) => {
      getOrderItems(order).forEach((item) => {
        const category = getDressCategory(item, dresses);

        const quantity = Number(item.quantity || 1);
        const price = Number(item.price || 0);

        const current = categoryMap.get(category) || {
          name: category,
          amount: 0,
          units: 0,
        };

        current.amount += price * quantity;
        current.units += quantity;

        categoryMap.set(category, current);
      });
    });

    const categoryTotal = [...categoryMap.values()].reduce(
      (sum, item) => sum + item.amount,
      0,
    );

    const categoryData = [...categoryMap.values()].map((item) => ({
      ...item,
      value:
        categoryTotal > 0 ? Math.round((item.amount / categoryTotal) * 100) : 0,
    }));

    // -----------------------------
    // PAYMENT METHODS
    // -----------------------------

    const paymentMap = new Map();

    paidOrders.forEach((order) => {
      const name = order.paymentMethod || "Other";

      const current = paymentMap.get(name) || {
        name,
        amount: 0,
        transactions: 0,
      };

      current.amount += Number(order.total ?? order.amount ?? 0);
      current.transactions += 1;

      paymentMap.set(name, current);
    });

    const paymentData = [...paymentMap.values()].map((item) => ({
      ...item,
      value: salesTotal > 0 ? Math.round((item.amount / salesTotal) * 100) : 0,
    }));

    // -----------------------------
    // INVENTORY
    // -----------------------------

    const inventoryCounts = {
      "In Stock": 0,
      "Low Stock": 0,
      "Out of Stock": 0,
    };

    dresses.forEach((dress) => {
      const quantity = Number(dress.quantity ?? dress.stock ?? 0);

      if (quantity <= 0) {
        inventoryCounts["Out of Stock"]++;
      } else if (quantity <= 5) {
        inventoryCounts["Low Stock"]++;
      } else {
        inventoryCounts["In Stock"]++;
      }
    });

    const inventoryTotal = dresses.length;

    const inventoryData = Object.entries(inventoryCounts).map(
      ([label, count]) => ({
        label,
        count,
        value:
          inventoryTotal > 0 ? Math.round((count / inventoryTotal) * 100) : 0,
      }),
    );

    // -----------------------------
    // REPORT TABLE
    // -----------------------------

    const reportTableRows = [
      ...orders.map((order) => {
        const items = getOrderItems(order);

        const categories = [
          ...new Set(
            items
              .map((item) => getDressCategory(item, dresses))
              .filter(Boolean),
          ),
        ];

        return {
          id: order.orderNumber || order.id,
          customer: getCustomerName(order),
          type: "Sale",
          amount: money(order.total ?? order.amount ?? 0),
          status:
            order.orderStatus || order.status || order.paymentStatus || "—",
          date: displayDate(dateOf(order)),
          category:
            categories.length > 0
              ? categories.join(", ")
              : items
                  .map((item) => item.dressName || item.name || item.item)
                  .filter(Boolean)
                  .join(", ") || "—",
          payment: order.paymentMethod || "—",
          sortDate: validDate(dateOf(order))?.getTime() || 0,
        };
      }),

      ...rentals.map((rental) => ({
        id: rental.id,
        customer: getCustomerName(rental),
        type: "Rental",
        amount: money(rental.fee || rental.total || 0),
        status: rental.status || "—",
        date: displayDate(rental.reservationDate || rental.pickupDate),
        category:
          dresses.find((dress) => dress.name === rental.dress)?.category || "—",
        payment: rental.payment || "—",
        sortDate:
          validDate(rental.reservationDate || rental.pickupDate)?.getTime() ||
          0,
      })),
    ].sort((a, b) => b.sortDate - a.sortDate);

    // -----------------------------
    // RECENT ACTIVITIES
    // -----------------------------

    const recentActivities = [
      ...orders.map((order) => ({
        id: order.id,
        type: "order",
        title: `Order ${order.orderNumber || order.id}`,
        description: `${getCustomerName(order)} · ${
          order.orderStatus || order.paymentStatus || "Order updated"
        }`,
        time: displayDate(dateOf(order)),
        date: dateOf(order),
      })),

      ...rentals.map((rental) => ({
        id: rental.id,
        type: "rental",
        title: `Rental ${rental.id}`,
        description: `${getCustomerName(rental)} · ${
          rental.status || "Reserved"
        }`,
        time: displayDate(rental.reservationDate || rental.pickupDate),
        date: rental.reservationDate || rental.pickupDate,
      })),
    ]
      .sort(
        (a, b) =>
          (validDate(b.date)?.getTime() || 0) -
          (validDate(a.date)?.getTime() || 0),
      )
      .slice(0, 8);

    // -----------------------------
    // CUSTOMER INSIGHTS
    // -----------------------------

    const totalSpend = customers.reduce(
      (sum, customer) => sum + Number(customer.totalSpent || 0),
      0,
    );

    const customerInsights = [
      {
        label: "Total Customers",
        value: customers.length.toLocaleString(),
        icon: "users",
      },
      {
        label: "New Customers",
        value: customers
          .filter((customer) =>
            withinPeriod(
              {
                date: customer.joinDate || customer.createdAt || customer.date,
              },
              period,
            ),
          )
          .length.toLocaleString(),
        icon: "new",
      },
      {
        label: "Returning Customers",
        value: customers
          .filter((customer) => Number(customer.totalOrders || 0) > 1)
          .length.toLocaleString(),
        icon: "returning",
      },
      {
        label: "Average Customer Spend",
        value: money(totalSpend / Math.max(1, customers.length)),
        icon: "average",
      },
    ];

    // -----------------------------
    // RENTAL METRICS
    // -----------------------------

    const returnedRentals = rentals.filter((rental) =>
      ["returned", "completed"].includes(
        String(rental.status || "").toLowerCase(),
      ),
    );

    const rentalMetrics = [
      {
        label: "Total Rentals",
        value: rentals.length.toLocaleString(),
        icon: "rentals",
      },
      {
        label: "Rental Revenue",
        value: money(rentalRevenue),
        icon: "revenue",
      },
      {
        label: "Returned Rentals",
        value: `${returnedRentals.length}/${rentals.length}`,
        icon: "returns",
      },
    ];

    // -----------------------------
    // REVENUE METRICS
    // -----------------------------

    const ordersTotal = orders.reduce(
      (sum, order) => sum + Number(order.total ?? order.amount ?? 0),
      0,
    );

    const revenueMetrics = [
      {
        label: "Sales Revenue",
        value: money(salesTotal),
      },
      {
        label: "Rental Revenue",
        value: money(rentalRevenue),
      },
      {
        label: "Orders Total",
        value: money(ordersTotal),
      },
      {
        label: "Combined Revenue",
        value: money(salesTotal + rentalRevenue),
      },
    ];

    return {
      summary,
      salesData,
      topDresses,
      categoryData,
      paymentData,
      inventoryData,
      reportTableRows,
      recentActivities,
      customerInsights,
      rentalMetrics,
      revenueMetrics,

      orders,
      rentals,
      customers,
      dresses,

      totalOrdersAll: snapshot.orders.length,
      rentalTotal,
    };
  }, [snapshot, period]);
}
