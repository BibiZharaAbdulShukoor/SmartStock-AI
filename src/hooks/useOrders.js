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
const DATA_EVENT = "smartstock:data-updated";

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

const migrateSampleOrders = (orders) => {
  let changed = false;
  const migratedOrders = orders.map((order) => {
    const isSampleOrder = /^ORD-100[1-6]$/.test(
      String(order.orderNumber || ""),
    );
    if (!isSampleOrder || !Array.isArray(order.items)) return order;
    let orderChanged = false;
    const updatedItems = order.items.map((item) => {
      const mapping = sampleDressMapping[String(item.dressId || "")];
      if (!mapping) return item;
      orderChanged = true;
      changed = true;
      return { ...item, ...mapping };
    });
    return orderChanged ? { ...order, items: updatedItems } : order;
  });
  if (changed) saveOrders(migratedOrders);
  return migratedOrders;
};

const initializeOrders = () => {
  const existingOrders = getOrders();
  if (existingOrders.length > 0) return migrateSampleOrders(existingOrders);
  saveOrders(initialOrders);
  return initialOrders;
};

const useOrders = () => {
  const [orders, setOrders] = useState(initializeOrders);

  const refreshOrders = useCallback(() => setOrders(getOrders()), []);

  const notifyOrdersUpdated = useCallback(() => {
    setOrders(getOrders());
    window.dispatchEvent(new Event(ORDERS_EVENT));
    window.dispatchEvent(new Event(DATA_EVENT));
  }, []);

  useEffect(() => {
    const handleStorageChange = (event) => {
      if (event.key === "smartstock_orders") refreshOrders();
    };
    window.addEventListener("storage", handleStorageChange);
    window.addEventListener(ORDERS_EVENT, refreshOrders);
    window.addEventListener(DATA_EVENT, refreshOrders);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener(ORDERS_EVENT, refreshOrders);
      window.removeEventListener(DATA_EVENT, refreshOrders);
    };
  }, [refreshOrders]);

  const createOrder = useCallback(
    (orderData) => {
      const newOrder = addOrderToStorage(orderData);
      if (newOrder) notifyOrdersUpdated();
      return newOrder;
    },
    [notifyOrdersUpdated],
  );

  const editOrder = useCallback(
    (orderId, updatedData) => {
      const success = updateOrderInStorage(orderId, updatedData);
      if (success) notifyOrdersUpdated();
      return success;
    },
    [notifyOrdersUpdated],
  );

  // Assign one active Firestore staff account to an order.
  const assignStaffToOrder = useCallback(
    (orderId, staff, assignedBy = "Admin") => {
      if (!orderId || !staff?.id || !staff?.name) return false;
      const currentOrder = getOrders().find(
        (order) =>
          String(order.id || order.orderNumber || "") === String(orderId),
      );
      if (!currentOrder) return false;
      const storageOrderId = currentOrder.id || currentOrder.orderNumber;
      const now = new Date().toISOString();
      const history = {
        id: `HIS-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        action: "Staff Assigned",
        note: `Assigned to ${staff.name}`,
        date: now,
      };
      const success = updateOrderInStorage(storageOrderId, {
        assignedStaffId: staff.id,
        assignedStaffName: staff.name,
        assignedAt: now,
        assignedBy,
        orderHistory: [...(currentOrder.orderHistory || []), history],
      });
      if (success) notifyOrdersUpdated();
      return success;
    },
    [notifyOrdersUpdated],
  );

  const removeStaffFromOrder = useCallback(
    (orderId) => {
      if (!orderId) return false;
      const currentOrder = getOrders().find(
        (order) =>
          String(order.id || order.orderNumber || "") === String(orderId),
      );
      if (!currentOrder) return false;
      const storageOrderId = currentOrder.id || currentOrder.orderNumber;
      const previousName = currentOrder.assignedStaffName || "assigned staff";
      const history = {
        id: `HIS-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        action: "Staff Assignment Removed",
        note: `Removed assignment from ${previousName}`,
        date: new Date().toISOString(),
      };
      const success = updateOrderInStorage(storageOrderId, {
        assignedStaffId: "",
        assignedStaffName: "",
        assignedAt: null,
        assignedBy: "",
        orderHistory: [...(currentOrder.orderHistory || []), history],
      });
      if (success) notifyOrdersUpdated();
      return success;
    },
    [notifyOrdersUpdated],
  );

  const cancelOrder = useCallback(
    (orderId, reason = "") => {
      const success = cancelOrderInStorage(orderId, reason);
      if (success) notifyOrdersUpdated();
      return success;
    },
    [notifyOrdersUpdated],
  );

  const archiveOrder = useCallback(
    (orderId) => {
      const success = archiveOrderInStorage(orderId);
      if (success) notifyOrdersUpdated();
      return success;
    },
    [notifyOrdersUpdated],
  );

  const restoreOrder = useCallback(
    (orderId) => {
      const success = restoreOrderInStorage(orderId);
      if (success) notifyOrdersUpdated();
      return success;
    },
    [notifyOrdersUpdated],
  );

  const changeOrderStatus = useCallback(
    (orderId, status, note = "") => {
      const success = updateOrderStatusInStorage(orderId, status, note);
      if (success) notifyOrdersUpdated();
      return success;
    },
    [notifyOrdersUpdated],
  );

  const changePayment = useCallback(
    (orderId, paymentData) => {
      const success = updatePaymentInStorage(orderId, paymentData);
      if (success) notifyOrdersUpdated();
      return success;
    },
    [notifyOrdersUpdated],
  );

  const changeTracking = useCallback(
    (orderId, trackingData) => {
      const success = updateTrackingInStorage(orderId, trackingData);
      if (success) notifyOrdersUpdated();
      return success;
    },
    [notifyOrdersUpdated],
  );

  const requestReturn = useCallback(
    (orderId, returnData) => {
      const success = addReturnRequestToStorage(orderId, returnData);
      if (success) notifyOrdersUpdated();
      return success;
    },
    [notifyOrdersUpdated],
  );

  const reviewReturn = useCallback(
    (orderId, returnId, status, refundAmount = 0) => {
      const success = updateReturnRequestInStorage(
        orderId,
        returnId,
        status,
        refundAmount,
      );
      if (success) notifyOrdersUpdated();
      return success;
    },
    [notifyOrdersUpdated],
  );

  const addHistory = useCallback(
    (orderId, action, note = "") => {
      const success = addOrderHistoryToStorage(orderId, action, note);
      if (success) notifyOrdersUpdated();
      return success;
    },
    [notifyOrdersUpdated],
  );

  const bulkUpdateOrders = useCallback(
    (orderIds, updatedData) => {
      const success = bulkUpdateOrdersInStorage(orderIds, updatedData);
      if (success) notifyOrdersUpdated();
      return success;
    },
    [notifyOrdersUpdated],
  );

  const removeOrder = useCallback(
    (orderId) => {
      const success = deleteOrderFromStorage(orderId);
      if (success) notifyOrdersUpdated();
      return success;
    },
    [notifyOrdersUpdated],
  );

  const activeOrders = orders.filter((order) => !order.isArchived);
  const archivedOrders = orders.filter((order) => order.isArchived === true);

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
    assignStaffToOrder,
    removeStaffFromOrder,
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
