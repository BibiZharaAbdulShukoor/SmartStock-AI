/*
  SmartStock AI - Order Storage

  Handles order data using LocalStorage.
  Supports:
  - Create orders
  - Update orders
  - Cancel orders
  - Archive orders
  - Restore orders
  - Permanently delete orders
  - Order history
*/

const ORDERS_STORAGE_KEY = "smartstock_orders";

const generateOrderId = () =>
  `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

const createHistoryEntry = (action, note = "") => ({
  id: `HIS-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
  action,
  note,
  date: new Date().toISOString(),
});

// Get all orders
export const getOrders = () => {
  try {
    const savedOrders = localStorage.getItem(ORDERS_STORAGE_KEY);

    if (!savedOrders) return [];

    const orders = JSON.parse(savedOrders);
    return Array.isArray(orders) ? orders : [];
  } catch (error) {
    console.error("Error loading orders:", error);
    return [];
  }
};

// Save all orders
export const saveOrders = (orders) => {
  try {
    if (!Array.isArray(orders)) {
      throw new Error("Orders must be an array.");
    }

    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));

    return true;
  } catch (error) {
    console.error("Error saving orders:", error);
    return false;
  }
};

// Add a new order
export const addOrder = (orderData) => {
  try {
    const orders = getOrders();
    const now = new Date().toISOString();

    const newOrder = {
      ...orderData,
      id: generateOrderId(),
      createdAt: now,
      updatedAt: now,
      isArchived: false,
      archivedAt: null,

      orderHistory: [
        ...(orderData.orderHistory || []),
        createHistoryEntry("Order Created", "New order registered."),
      ],

      returnRequests: orderData.returnRequests || [],

      tracking: orderData.tracking || {
        trackingNumber: "",
        shippingMethod: "",
        estimatedDelivery: "",
        actualDelivery: "",
      },
    };

    const saved = saveOrders([newOrder, ...orders]);

    return saved ? newOrder : null;
  } catch (error) {
    console.error("Error adding order:", error);
    return null;
  }
};

// Get one order by ID
export const getOrderById = (orderId) =>
  getOrders().find((order) => order.id === orderId) || null;

// Get one order by order number
export const getOrderByNumber = (orderNumber) =>
  getOrders().find((order) => order.orderNumber === orderNumber) || null;

// Update an existing order
export const updateOrder = (orderId, updatedData) => {
  try {
    const orders = getOrders();

    const orderExists = orders.some(
      (order) =>
        String(order.id || order.orderNumber || "") === String(orderId),
    );

    if (!orderExists) return false;

    const updatedOrders = orders.map((order) => {
      if (String(order.id || order.orderNumber || "") !== String(orderId))
        return order;

      return {
        ...order,
        ...updatedData,
        id: order.id,
        updatedAt: new Date().toISOString(),
      };
    });

    return saveOrders(updatedOrders);
  } catch (error) {
    console.error("Error updating order:", error);
    return false;
  }
};

// Add an entry to order history
export const addOrderHistory = (orderId, action, note = "") => {
  const order = getOrderById(orderId);

  if (!order) return false;

  return updateOrder(orderId, {
    orderHistory: [
      ...(order.orderHistory || []),
      createHistoryEntry(action, note),
    ],
  });
};

// Cancel an order without deleting its record
export const cancelOrder = (orderId, reason = "") => {
  const order = getOrderById(orderId);

  if (
    !order ||
    order.isArchived ||
    ["Cancelled", "Returned"].includes(order.orderStatus)
  ) {
    return false;
  }

  return updateOrder(orderId, {
    orderStatus: "Cancelled",
    cancellationReason: reason,
    cancelledAt: new Date().toISOString(),

    orderHistory: [
      ...(order.orderHistory || []),
      createHistoryEntry("Order Cancelled", reason),
    ],
  });
};

// Archive an order
export const archiveOrder = (orderId) => {
  const order = getOrderById(orderId);

  if (!order || order.isArchived) return false;

  if (order.orderStatus !== "Cancelled") {
    return false;
  }

  return updateOrder(orderId, {
    isArchived: true,
    archivedAt: new Date().toISOString(),

    orderHistory: [
      ...(order.orderHistory || []),
      createHistoryEntry("Order Archived", "Order moved to archived orders."),
    ],
  });
};

// Restore an archived order
export const restoreOrder = (orderId) => {
  const order = getOrderById(orderId);

  if (!order || !order.isArchived) return false;

  return updateOrder(orderId, {
    isArchived: false,
    archivedAt: null,

    orderHistory: [
      ...(order.orderHistory || []),
      createHistoryEntry("Order Restored", "Order restored to active orders."),
    ],
  });
};

// Get archived orders
export const getArchivedOrders = () =>
  getOrders().filter((order) => order.isArchived === true);

// Get active orders
export const getActiveOrders = () =>
  getOrders().filter((order) => !order.isArchived);

// Update order status
export const updateOrderStatus = (orderId, status, note = "") => {
  const order = getOrderById(orderId);

  if (!order || order.isArchived) return false;

  return updateOrder(orderId, {
    orderStatus: status,

    orderHistory: [
      ...(order.orderHistory || []),
      createHistoryEntry(`Status changed to ${status}`, note),
    ],
  });
};

// Update payment information
export const updatePayment = (orderId, paymentData) => {
  const order = getOrderById(orderId);

  if (!order || order.isArchived) return false;

  return updateOrder(orderId, {
    ...paymentData,

    orderHistory: [
      ...(order.orderHistory || []),
      createHistoryEntry(
        "Payment Updated",
        paymentData.paymentStatus || "Payment information changed.",
      ),
    ],
  });
};

// Update shipping and tracking information
export const updateTracking = (orderId, trackingData) => {
  const order = getOrderById(orderId);

  if (!order || order.isArchived) return false;

  return updateOrder(orderId, {
    tracking: {
      ...(order.tracking || {}),
      ...trackingData,
    },

    orderHistory: [
      ...(order.orderHistory || []),
      createHistoryEntry("Shipping Updated", "Tracking information updated."),
    ],
  });
};

// Add a return request
export const addReturnRequest = (orderId, returnData) => {
  const order = getOrderById(orderId);

  if (
    !order ||
    order.isArchived ||
    ["Cancelled", "Returned"].includes(order.orderStatus)
  ) {
    return false;
  }

  const request = {
    id: `RET-${Date.now()}`,
    status: "Pending",
    requestedAt: new Date().toISOString(),
    ...returnData,
  };

  return updateOrder(orderId, {
    returnRequests: [...(order.returnRequests || []), request],

    orderHistory: [
      ...(order.orderHistory || []),
      createHistoryEntry("Return Requested", returnData.reason || ""),
    ],
  });
};

// Update a return request
export const updateReturnRequest = (
  orderId,
  returnId,
  status,
  refundAmount = 0,
) => {
  const order = getOrderById(orderId);

  if (!order || order.isArchived) return false;

  const requestExists = (order.returnRequests || []).some(
    (request) => request.id === returnId,
  );

  if (!requestExists) return false;

  const updatedRequests = order.returnRequests.map((request) =>
    request.id === returnId
      ? {
          ...request,
          status,
          refundAmount: Number(refundAmount),
          reviewedAt: new Date().toISOString(),
        }
      : request,
  );

  const updatedOrderData = {
    returnRequests: updatedRequests,

    orderHistory: [
      ...(order.orderHistory || []),
      createHistoryEntry(`Return ${status}`, `Refund: ${refundAmount}`),
    ],
  };

  if (status === "Approved") {
    updatedOrderData.orderStatus = "Returned";
    updatedOrderData.paymentStatus = "Refunded";
  }

  return updateOrder(orderId, updatedOrderData);
};

// Bulk update orders
export const bulkUpdateOrders = (orderIds, updatedData) => {
  try {
    const selectedIds = new Set(orderIds);

    const updatedOrders = getOrders().map((order) =>
      selectedIds.has(order.id) && !order.isArchived
        ? {
            ...order,
            ...updatedData,
            updatedAt: new Date().toISOString(),

            orderHistory: [
              ...(order.orderHistory || []),
              createHistoryEntry(
                "Bulk Update",
                updatedData.orderStatus || "Order updated.",
              ),
            ],
          }
        : order,
    );

    return saveOrders(updatedOrders);
  } catch (error) {
    console.error("Error updating selected orders:", error);

    return false;
  }
};

// Permanently delete an order
export const deleteOrder = (orderId) => {
  try {
    const orders = getOrders();

    const updatedOrders = orders.filter((order) => order.id !== orderId);

    if (updatedOrders.length === orders.length) {
      return false;
    }

    return saveOrders(updatedOrders);
  } catch (error) {
    console.error("Error deleting order:", error);
    return false;
  }
};

// Clear all orders
export const clearOrders = () => {
  try {
    localStorage.removeItem(ORDERS_STORAGE_KEY);
    return true;
  } catch (error) {
    console.error("Error clearing orders:", error);
    return false;
  }
};
