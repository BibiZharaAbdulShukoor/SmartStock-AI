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

// Get the quantity of a dress
function getQuantity(dress) {
  return toNumber(dress.quantity ?? dress.stock ?? dress.totalQuantity ?? 0);
}

// Get the date from an item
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

// Get monthly revenue for the current year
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

// Format currency
export function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

// Main dashboard data
export function getDashboardData() {
  const dresses = readData(STORAGE_KEYS.dresses);
  const rentals = readData(STORAGE_KEYS.rentals);
  const orders = readData(STORAGE_KEYS.orders);
  const customers = readData(STORAGE_KEYS.customers);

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

  const lowStockProducts = dresses
    .filter((dress) => {
      const quantity = getQuantity(dress);
      return quantity > 0 && quantity <= 3;
    })
    .sort((a, b) => getQuantity(a) - getQuantity(b));

  const outOfStockProducts = dresses.filter(
    (dress) => getQuantity(dress) === 0,
  );

  const activeRentals = rentals.filter((rental) => {
    const status = String(rental.status ?? "").toLowerCase();
    return ["active", "ongoing", "rented"].includes(status);
  });

  const pendingRentals = rentals.filter((rental) => {
    const status = String(rental.status ?? "").toLowerCase();
    return ["pending", "reserved"].includes(status);
  });

  const completedOrders = orders.filter((order) => {
    const status = String(order.status ?? "").toLowerCase();
    return !["cancelled", "canceled", "rejected"].includes(status);
  });

  const totalRevenue = completedOrders.reduce(
    (total, order) => total + getOrderRevenue(order),
    0,
  );

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyRevenue = completedOrders
    .filter((order) => {
      const date = getItemDate(order);
      return (
        date &&
        date.getMonth() === currentMonth &&
        date.getFullYear() === currentYear
      );
    })
    .reduce((total, order) => total + getOrderRevenue(order), 0);

  const recentRentals = [...rentals]
    .sort((a, b) => {
      const dateA = getItemDate(a)?.getTime() ?? 0;
      const dateB = getItemDate(b)?.getTime() ?? 0;
      return dateB - dateA;
    })
    .slice(0, 5);

  const monthlyRevenueData = getMonthlyRevenue(completedOrders);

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
    lowStockProducts: [...outOfStockProducts, ...lowStockProducts].slice(0, 5),

    inventory: {
      available: availablePercentage,
      rented: rentedPercentage,
      total: totalDresses,
    },
  };
}
