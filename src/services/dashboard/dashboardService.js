const STORAGE_KEYS = {
  dresses: "smartstock_dresses",
  rentals: "smartstock_rentals",
  orders: "smartstock_orders",
  customers: "smartstock_customers",
};

// Read saved data safely
function readData(key) {
  try {
    const saved = localStorage.getItem(key);
    if (!saved) return [];

    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error(`Could not read ${key}:`, error);
    return [];
  }
}

// Convert values to numbers safely
function toNumber(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

// Get dress quantity
function getQuantity(dress) {
  return toNumber(dress.quantity ?? dress.stock ?? dress.totalQuantity ?? 0);
}

// Get item date
function getItemDate(item) {
  const date = item.createdAt ?? item.orderDate ?? item.rentalDate ?? item.date;

  if (!date) return null;

  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

// Get order revenue
function getOrderRevenue(order) {
  return toNumber(
    order.totalAmount ?? order.total ?? order.amount ?? order.price ?? 0,
  );
}

// Get dress status
function getDressStatus(dress) {
  return String(dress.status ?? "").toLowerCase();
}

// Format currency
export function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

// Filter orders by selected date range
function filterOrdersByDate(orders, startDate, endDate) {
  if (!startDate || !endDate) return orders;

  const start = new Date(startDate);
  const end = new Date(endDate);

  start.setHours(0, 0, 0, 0);
  end.setHours(23, 59, 59, 999);

  return orders.filter((order) => {
    const date = getItemDate(order);

    return date && date >= start && date <= end;
  });
}

// Get monthly revenue
function getMonthlyRevenue(orders) {
  const currentYear = new Date().getFullYear();

  const monthlyData = Array.from({ length: 12 }, (_, index) => ({
    month: new Date(currentYear, index).toLocaleString("en-US", {
      month: "short",
    }),
    revenue: 0,
  }));

  orders.forEach((order) => {
    const date = getItemDate(order);

    if (!date || date.getFullYear() !== currentYear) return;

    monthlyData[date.getMonth()].revenue += getOrderRevenue(order);
  });

  return monthlyData;
}

// Main dashboard data
export function getDashboardData(dateRange = {}) {
  const dresses = readData(STORAGE_KEYS.dresses);
  const rentals = readData(STORAGE_KEYS.rentals);
  const orders = readData(STORAGE_KEYS.orders);
  const customers = readData(STORAGE_KEYS.customers);

  const { startDate = null, endDate = null } = dateRange;

  // Products
  const totalDresses = dresses.reduce(
    (total, dress) => total + getQuantity(dress),
    0,
  );

  const availableDresses = dresses.reduce((total, dress) => {
    const status = getDressStatus(dress);
    const quantity = getQuantity(dress);

    if (
      status === "maintenance" ||
      status === "unavailable" ||
      status === "out of stock"
    ) {
      return total;
    }

    return total + quantity;
  }, 0);

  // Low stock products
  const lowStockProducts = dresses
    .filter((dress) => {
      const quantity = getQuantity(dress);
      return quantity > 0 && quantity <= 3;
    })
    .sort((a, b) => getQuantity(a) - getQuantity(b));

  const outOfStockProducts = dresses.filter(
    (dress) => getQuantity(dress) === 0,
  );

  // Rentals
  const activeRentals = rentals.filter((rental) => {
    const status = String(rental.status ?? "").toLowerCase();

    return ["active", "ongoing", "rented"].includes(status);
  });

  const pendingRentals = rentals.filter((rental) => {
    const status = String(rental.status ?? "").toLowerCase();

    return ["pending", "reserved"].includes(status);
  });

  // Completed orders
  const completedOrders = orders.filter((order) => {
    const status = String(order.status ?? "").toLowerCase();

    return !["cancelled", "canceled", "rejected"].includes(status);
  });

  // Apply selected date range
  const filteredOrders = filterOrdersByDate(
    completedOrders,
    startDate,
    endDate,
  );

  // Total revenue for selected period
  const totalRevenue = filteredOrders.reduce(
    (total, order) => total + getOrderRevenue(order),
    0,
  );

  // Current month revenue
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyRevenue = filteredOrders
    .filter((order) => {
      const date = getItemDate(order);

      return (
        date &&
        date.getMonth() === currentMonth &&
        date.getFullYear() === currentYear
      );
    })
    .reduce((total, order) => total + getOrderRevenue(order), 0);

  // Recent rentals
  const recentRentals = [...rentals]
    .sort((a, b) => {
      const dateA = getItemDate(a)?.getTime() ?? 0;
      const dateB = getItemDate(b)?.getTime() ?? 0;

      return dateB - dateA;
    })
    .slice(0, 5);

  // Monthly revenue chart data
  const monthlyRevenueData = getMonthlyRevenue(filteredOrders);

  // Inventory percentages
  const availablePercentage =
    totalDresses > 0 ? Math.round((availableDresses / totalDresses) * 100) : 0;

  const rentedQuantity = Math.max(totalDresses - availableDresses, 0);

  const rentedPercentage =
    totalDresses > 0 ? Math.round((rentedQuantity / totalDresses) * 100) : 0;

  return {
    stats: {
      totalDresses,
      availableDresses,
      activeRentals: activeRentals.length,
      lowStock: lowStockProducts.length + outOfStockProducts.length,
      totalCustomers: customers.length,
      totalRevenue,
      monthlyRevenue,
      pendingRentals: pendingRentals.length,
    },

    monthlyRevenueData,
    recentRentals,

    filteredOrders,

    lowStockProducts: [...outOfStockProducts, ...lowStockProducts].slice(0, 5),

    inventory: {
      available: availablePercentage,
      rented: rentedPercentage,
      total: totalDresses,
    },
  };
}
