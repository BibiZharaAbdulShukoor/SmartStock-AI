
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

// Initialize sample orders only when LocalStorage is empty
const initializeOrders = () => {
  const existingOrders = getOrders();

  if (existingOrders.length > 0) {
    return existingOrders;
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
  const createOrder = useCallback((orderData) => {
    const newOrder = addOrderToStorage(orderData);

    if (newOrder) {
      notifyOrdersUpdated();
    }

    return newOrder;
  }, [notifyOrdersUpdated]);

  // Edit an existing order
  const editOrder = useCallback((orderId, updatedData) => {
    const success = updateOrderInStorage(orderId, updatedData);

    if (success) {
      notifyOrdersUpdated();
    }

    return success;
  }, [notifyOrdersUpdated]);

  // Cancel an order without deleting it
  const cancelOrder = useCallback((orderId, reason = "") => {
    const success = cancelOrderInStorage(orderId, reason);

    if (success) {
      notifyOrdersUpdated();
    }

    return success;
  }, [notifyOrdersUpdated]);

  // Update order status
  const changeOrderStatus = useCallback((orderId, status, note = "") => {
    const success = updateOrderStatusInStorage(orderId, status, note);

    if (success) {
      notifyOrdersUpdated();
    }

    return success;
  }, [notifyOrdersUpdated]);

  // Update payment details
  const changePayment = useCallback((orderId, paymentData) => {
    const success = updatePaymentInStorage(orderId, paymentData);

    if (success) {
      notifyOrdersUpdated();
    }

    return success;
  }, [notifyOrdersUpdated]);

  // Update shipping and tracking information
  const changeTracking = useCallback((orderId, trackingData) => {
    const success = updateTrackingInStorage(orderId, trackingData);

    if (success) {
      notifyOrdersUpdated();
    }

    return success;
  }, [notifyOrdersUpdated]);

  // Submit a return request
  const requestReturn = useCallback((orderId, returnData) => {
    const success = addReturnRequestToStorage(orderId, returnData);

    if (success) {
      notifyOrdersUpdated();
    }

    return success;
  }, [notifyOrdersUpdated]);

  // Approve or reject a return request
  const reviewReturn = useCallback((
    orderId,
    returnId,
    status,
    refundAmount = 0
  ) => {
    const success = updateReturnRequestInStorage(
      orderId,
      returnId,
      status,
      refundAmount
    );

    if (success) {
      notifyOrdersUpdated();
    }

    return success;
  }, [notifyOrdersUpdated]);

  // Add a history entry
  const addHistory = useCallback((orderId, action, note = "") => {
    const success = addOrderHistoryToStorage(orderId, action, note);

    if (success) {
      notifyOrdersUpdated();
    }

    return success;
  }, [notifyOrdersUpdated]);

  // Update multiple orders
  const bulkUpdateOrders = useCallback((orderIds, updatedData) => {
    const success = bulkUpdateOrdersInStorage(orderIds, updatedData);

    if (success) {
      notifyOrdersUpdated();
    }

    return success;
  }, [notifyOrdersUpdated]);

  // Permanently delete an order (not for normal cancellation)
  const removeOrder = useCallback((orderId) => {
    const success = deleteOrderFromStorage(orderId);

    if (success) {
      notifyOrdersUpdated();
    }

    return success;
  }, [notifyOrdersUpdated]);

  // Calculate order statistics
  const statistics = {
    totalOrders: orders.length,

    totalRevenue: orders
      .filter((order) => order.paymentStatus === "Paid")
      .reduce(
        (sum, order) => sum + Number(order.total || 0),
        0
      ),

    pendingOrders: orders.filter(
      (order) => order.orderStatus === "Pending"
    ).length,

    completedOrders: orders.filter(
      (order) =>
        ["Completed", "Delivered"].includes(order.orderStatus)
    ).length,

    cancelledOrders: orders.filter(
      (order) => order.orderStatus === "Cancelled"
    ).length,

    processingOrders: orders.filter(
      (order) => order.orderStatus === "Processing"
    ).length,

    shippedOrders: orders.filter(
      (order) => order.orderStatus === "Shipped"
    ).length,

    returnedOrders: orders.filter(
      (order) => order.orderStatus === "Returned"
    ).length,

    unpaidOrders: orders.filter(
      (order) =>
        ["Pending", "Partial", "Failed"].includes(order.paymentStatus)
    ).length,
  };

  return {
    orders,
    statistics,
    refreshOrders,

    createOrder,
    editOrder,
    removeOrder,

    cancelOrder,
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
