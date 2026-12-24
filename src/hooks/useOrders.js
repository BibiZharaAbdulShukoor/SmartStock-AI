/*
  SmartStock AI - useOrders Hook

  Central hook for managing all order operations.
  Uses LocalStorage and synchronizes changes across browser tabs.
*/

import { useCallback, useEffect, useState } from "react";

import {
  getOrders,
  saveOrders,
  addOrder as addOrderToStorage,
  updateOrder as updateOrderInStorage,
  deleteOrder as deleteOrderFromStorage,
  cancelOrder as cancelOrderInStorage,
  archiveOrder as archiveOrderInStorage,
  restoreOrder as restoreOrderInStorage,
  updateOrderStatus as updateOrderStatusInStorage,
  updatePayment as updatePaymentInStorage,
  updateTracking as updateTrackingInStorage,
  addReturnRequest as addReturnRequestToStorage,
  updateReturnRequest as updateReturnRequestInStorage,
  bulkUpdateOrders as bulkUpdateOrdersInStorage,
  addOrderHistory as addOrderHistoryToStorage,
} from "../services/storage/orderStorage";

import { initialOrders } from "../data/orders";

const ORDERS_EVENT = "smartstock-orders-updated";

/*
  Mapping between old sample dress IDs
  and the actual Inventory dress IDs.
*/

const sampleDressMapping = {
  "DR-001": {
    dressId: "101",
    dressName: "Royal Evening Gown",
    category: "Evening Dress",
  },

  "DR-002": {
    dressId: "102",
    dressName: "Elegant Party Dress",
    category: "Party Dress",
  },

  "DR-003": {
    dressId: "103",
    dressName: "Classic Bridal Gown",
    category: "Bridal Dress",
  },

  "DR-004": {
    dressId: "104",
    dressName: "Lavender Dream Dress",
    category: "Evening Dress",
  },

  "DR-005": {
    dressId: "105",
    dressName: "Golden Party Dress",
    category: "Party Dress",
  },

  "DR-006": {
    dressId: "106",
    dressName: "White Bridal Gown",
    category: "Bridal Dress",
  },
};

/*
  Migrate old sample orders.
*/

const migrateSampleOrders = (orders) => {
  let changed = false;

  const migratedOrders = orders.map((order) => {
    const isSampleOrder = /^ORD-100[1-6]$/.test(
      String(order.orderNumber || ""),
    );

    if (!isSampleOrder || !Array.isArray(order.items)) {
      return order;
    }

    let orderChanged = false;

    const updatedItems = order.items.map((item) => {
      const mapping = sampleDressMapping[String(item.dressId || "")];

      if (!mapping) {
        return item;
      }

      orderChanged = true;
      changed = true;

      return {
        ...item,
        ...mapping,
      };
    });

    if (!orderChanged) {
      return order;
    }

    return {
      ...order,
      items: updatedItems,
    };
  });

  if (changed) {
    saveOrders(migratedOrders);
  }

  return migratedOrders;
};

/*
  Initialize orders.
*/

const initializeOrders = () => {
  const existingOrders = getOrders();

  if (existingOrders.length > 0) {
    return migrateSampleOrders(existingOrders);
  }

  saveOrders(initialOrders);

  return initialOrders;
};

const useOrders = () => {
  const [orders, setOrders] = useState(initializeOrders);

  // Refresh orders from LocalStorage
  const refreshOrders = useCallback(() => {
    setOrders(getOrders());
  }, []);

  // Notify all components and browser tabs
  const notifyOrdersUpdated = useCallback(() => {
    setOrders(getOrders());

    window.dispatchEvent(new Event(ORDERS_EVENT));
  }, []);

  // Listen for updates
  useEffect(() => {
    const handleStorageChange = (event) => {
      if (event.key === "smartstock_orders") {
        refreshOrders();
      }
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener(ORDERS_EVENT, refreshOrders);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener(ORDERS_EVENT, refreshOrders);
    };
  }, [refreshOrders]);

  // Create a new order
  const createOrder = useCallback(
    (orderData) => {
      const newOrder = addOrderToStorage(orderData);

      if (newOrder) {
        notifyOrdersUpdated();
      }

      return newOrder;
    },
    [notifyOrdersUpdated],
  );

  // Edit an existing order
  const editOrder = useCallback(
    (orderId, updatedData) => {
      const success = updateOrderInStorage(orderId, updatedData);

      if (success) {
        notifyOrdersUpdated();
      }

      return success;
    },
    [notifyOrdersUpdated],
  );

  // Cancel an order without deleting it
  const cancelOrder = useCallback(
    (orderId, reason = "") => {
      const success = cancelOrderInStorage(orderId, reason);

      if (success) {
        notifyOrdersUpdated();
      }

      return success;
    },
    [notifyOrdersUpdated],
  );

  // Archive a cancelled order
  const archiveOrder = useCallback(
    (orderId) => {
      const success = archiveOrderInStorage(orderId);

      if (success) {
        notifyOrdersUpdated();
      }

      return success;
    },
    [notifyOrdersUpdated],
  );

  // Restore an archived order
  const restoreOrder = useCallback(
    (orderId) => {
      const success = restoreOrderInStorage(orderId);

      if (success) {
        notifyOrdersUpdated();
      }

      return success;
    },
    [notifyOrdersUpdated],
  );

  // Update order status
  const changeOrderStatus = useCallback(
    (orderId, status, note = "") => {
      const success = updateOrderStatusInStorage(orderId, status, note);

      if (success) {
        notifyOrdersUpdated();
      }

      return success;
    },
    [notifyOrdersUpdated],
  );

  // Update payment details
  const changePayment = useCallback(
    (orderId, paymentData) => {
      const success = updatePaymentInStorage(orderId, paymentData);

      if (success) {
        notifyOrdersUpdated();
      }

      return success;
    },
    [notifyOrdersUpdated],
  );

  // Update shipping and tracking information
  const changeTracking = useCallback(
    (orderId, trackingData) => {
      const success = updateTrackingInStorage(orderId, trackingData);

      if (success) {
        notifyOrdersUpdated();
      }

      return success;
    },
    [notifyOrdersUpdated],
  );

  // Submit a return request
  const requestReturn = useCallback(
    (orderId, returnData) => {
      const success = addReturnRequestToStorage(orderId, returnData);

      if (success) {
        notifyOrdersUpdated();
      }

      return success;
    },
    [notifyOrdersUpdated],
  );

  // Approve or reject a return request
  const reviewReturn = useCallback(
    (orderId, returnId, status, refundAmount = 0) => {
      const success = updateReturnRequestInStorage(
        orderId,
        returnId,
        status,
        refundAmount,
      );

      if (success) {
        notifyOrdersUpdated();
      }

      return success;
    },
    [notifyOrdersUpdated],
  );

  // Add a history entry
  const addHistory = useCallback(
    (orderId, action, note = "") => {
      const success = addOrderHistoryToStorage(orderId, action, note);

      if (success) {
        notifyOrdersUpdated();
      }

      return success;
    },
    [notifyOrdersUpdated],
  );

  // Update multiple orders
  const bulkUpdateOrders = useCallback(
    (orderIds, updatedData) => {
      const success = bulkUpdateOrdersInStorage(orderIds, updatedData);

      if (success) {
        notifyOrdersUpdated();
      }

      return success;
    },
    [notifyOrdersUpdated],
  );

  // Permanently delete an order
  const removeOrder = useCallback(
    (orderId) => {
      const success = deleteOrderFromStorage(orderId);

      if (success) {
        notifyOrdersUpdated();
      }

      return success;
    },
    [notifyOrdersUpdated],
  );

  // Separate active and archived orders
  const activeOrders = orders.filter((order) => !order.isArchived);

  const archivedOrders = orders.filter((order) => order.isArchived === true);

  // Calculate order statistics
  const statistics = {
    totalOrders: activeOrders.length,

    archivedOrders: archivedOrders.length,

    totalRevenue: orders
      .filter((order) => order.paymentStatus === "Paid")
      .reduce((sum, order) => sum + Number(order.total || 0), 0),

    pendingOrders: activeOrders.filter(
      (order) => order.orderStatus === "Pending",
    ).length,

    completedOrders: activeOrders.filter((order) =>
      ["Completed", "Delivered"].includes(order.orderStatus),
    ).length,

    cancelledOrders: activeOrders.filter(
      (order) => order.orderStatus === "Cancelled",
    ).length,

    processingOrders: activeOrders.filter(
      (order) => order.orderStatus === "Processing",
    ).length,

    shippedOrders: activeOrders.filter(
      (order) => order.orderStatus === "Shipped",
    ).length,

    returnedOrders: activeOrders.filter(
      (order) => order.orderStatus === "Returned",
    ).length,

    unpaidOrders: activeOrders.filter((order) =>
      ["Pending", "Partial", "Failed"].includes(order.paymentStatus),
    ).length,
  };

  return {
    orders,
    activeOrders,
    archivedOrders,
    statistics,

    refreshOrders,

    createOrder,
    editOrder,
    removeOrder,

    cancelOrder,
    archiveOrder,
    restoreOrder,

    changeOrderStatus,
    changePayment,
    changeTracking,

    requestReturn,
    reviewReturn,

    addHistory,
    bulkUpdateOrders,
  };
};

export default useOrders;
