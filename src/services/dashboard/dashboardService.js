const STORAGE_KEYS = {
  dresses: "smartstock_dresses",
  rentals: "smartstock_rentals",
  orders: "smartstock_orders",
  customers: "smartstock_customers",
};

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

function toNumber(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

function getQuantity(dress) {
  return Math.max(
    0,
    toNumber(dress.quantity ?? dress.stock ?? dress.totalQuantity ?? 0),
  );
}

function getItemDate(item) {
  const value =
    item.orderDate ??
    item.reservationDate ??
    item.rentalDate ??
    item.createdAt ??
    item.date ??
    item.created_at;

  if (!value) return null;

  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function getOrderStatus(order) {
  return String(order.orderStatus ?? order.status ?? "").toLowerCase();
}

function isCancelledOrReturned(order) {
  return [
    "cancelled",
    "canceled",
    "rejected",
    "returned",
    "refunded",
  ].includes(getOrderStatus(order)) ||
    String(order.paymentStatus ?? "").toLowerCase() === "refunded";
}

function isPaidOrder(order) {
  return (
    String(order.paymentStatus ?? "").toLowerCase() === "paid" &&
    !isCancelledOrReturned(order)
  );
}

function getOrderRevenue(order) {
  return toNumber(
    order.totalAmount ?? order.total ?? order.amount ?? order.price ?? 0,
  );
}

function getDressStatus(dress) {
  return String(dress.status ?? "")
    .toLowerCase()
    .replace(/[-_]/g, " ")
    .trim();
}

export function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(toNumber(value));
}

function filterOrdersByDate(orders, startDate, endDate) {
  if (!startDate || !endDate) return orders;

  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T23:59:59.999`);

  return orders.filter((order) => {
    const date = getItemDate(order);
    return date && date >= start && date <= end;
  });
}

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

function getBestSellingDresses(orders, dresses) {
  const sales = new Map();

  orders.forEach((order) => {
    if (!isPaidOrder(order) || !Array.isArray(order.items)) return;

    order.items.forEach((item) => {
      const quantity = Math.max(0, toNumber(item.quantity));
      if (!quantity) return;

      const id = item.dressId ?? item.productId ?? item.dressName ?? item.name;
      if (!id) return;

      const key = String(id);
      const current = sales.get(key) ?? {
        id: key,
        name: item.dressName ?? item.name ?? "Unnamed Dress",
        soldCount: 0,
      };

      current.soldCount += quantity;
      sales.set(key, current);
    });
  });

  return [...sales.values()]
    .sort((a, b) => b.soldCount - a.soldCount)
    .slice(0, 5)
    .map((sale) => {
      const dress = dresses.find(
        (item) =>
          String(item.id ?? item._id ?? "") === sale.id ||
          String(item.name ?? item.title ?? "") === sale.name,
      );

      return {
        ...sale,
        id: dress?.id ?? dress?._id ?? null,
        name: dress?.name ?? dress?.title ?? sale.name,
        image: dress?.image ?? dress?.imageUrl ?? null,
      };
    });
}


function getRecentActivities(orders, rentals, customers) {
  const activities = [];

  orders.forEach((order) => {
    const date = getItemDate(order);
    if (!date) return;

    const orderNumber = order.orderNumber ?? order.id ?? "Order";
    const customer = order.customerName ?? order.customer?.name;

    activities.push({
      id: `order-${order.id ?? orderNumber}`,
      title: `Order ${orderNumber}${customer ? ` from ${customer}` : ""}`,
      date: date.toISOString(),
      type: "order",
    });
  });

  rentals.forEach((rental) => {
    const date = getItemDate(rental);
    if (!date) return;

    const customer =
      rental.customerName ??
      rental.customer?.name ??
      rental.customer ??
      "Customer";

    activities.push({
      id: `rental-${rental.id ?? date.getTime()}`,
      title: `Rental activity for ${typeof customer === "object" ? customer.name ?? "Customer" : customer}`,
      date: date.toISOString(),
      type: "rental",
    });
  });

  customers.forEach((customer) => {
    const date = getItemDate(customer);
    if (!date) return;

    const name =
      customer.name ??
      [customer.firstName, customer.lastName].filter(Boolean).join(" ") ??
      "Customer";

    activities.push({
      id: `customer-${customer.id ?? customer._id ?? date.getTime()}`,
      title: `Customer registered: ${name}`,
      date: date.toISOString(),
      type: "customer",
    });
  });

  return activities
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);
}

export function getDashboardData(dateRange = {}) {
  const dresses = readData(STORAGE_KEYS.dresses);
  const rentals = readData(STORAGE_KEYS.rentals);
  const orders = readData(STORAGE_KEYS.orders);
  const customers = readData(STORAGE_KEYS.customers);

  const { startDate = null, endDate = null } = dateRange;

  const totalDresses = dresses.reduce(
    (total, dress) => total + getQuantity(dress),
    0,
  );

  const availableDresses = dresses.reduce((total, dress) => {
    const status = getDressStatus(dress);
    const unavailableStatuses = [
      "maintenance",
      "unavailable",
      "out of stock",
      "rented",
    ];

    if (unavailableStatuses.includes(status)) return total;
    return total + getQuantity(dress);
  }, 0);

  const outOfStockProducts = dresses.filter(
    (dress) => getQuantity(dress) === 0,
  );

  const lowStockProducts = dresses
    .filter((dress) => {
      const quantity = getQuantity(dress);
      return quantity > 0 && quantity <= 5;
    })
    .sort((a, b) => getQuantity(a) - getQuantity(b));

  const activeRentals = rentals.filter((rental) =>
    ["active", "ongoing", "rented"].includes(
      String(rental.status ?? "").toLowerCase(),
    ),
  );

  const pendingRentals = rentals.filter((rental) =>
    ["pending", "reserved"].includes(
      String(rental.status ?? "").toLowerCase(),
    ),
  );

  const paidOrders = orders.filter(isPaidOrder);
  const filteredOrders = filterOrdersByDate(
    paidOrders,
    startDate,
    endDate,
  );

  const totalRevenue = filteredOrders.reduce(
    (total, order) => total + getOrderRevenue(order),
    0,
  );

  const now = new Date();
  const monthlyRevenue = paidOrders
    .filter((order) => {
      const date = getItemDate(order);

      return (
        date &&
        date.getMonth() === now.getMonth() &&
        date.getFullYear() === now.getFullYear()
      );
    })
    .reduce((total, order) => total + getOrderRevenue(order), 0);

  const recentRentals = [...rentals]
    .sort(
      (a, b) =>
        (getItemDate(b)?.getTime() ?? 0) -
        (getItemDate(a)?.getTime() ?? 0),
    )
    .slice(0, 5);

  const availablePercentage =
    totalDresses > 0
      ? Math.round((availableDresses / totalDresses) * 100)
      : 0;

  const unavailablePercentage =
    totalDresses > 0
      ? 100 - availablePercentage
      : 0;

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
    monthlyRevenueData: getMonthlyRevenue(paidOrders),
    recentRentals,
    recentActivities: getRecentActivities(orders, rentals, customers),
    bestSellingDresses: getBestSellingDresses(paidOrders, dresses),
    filteredOrders,
    lowStockProducts: [...outOfStockProducts, ...lowStockProducts].slice(0, 5),
    inventory: {
      available: availablePercentage,
      unavailable: unavailablePercentage,
      total: totalDresses,
    },
  };
}

