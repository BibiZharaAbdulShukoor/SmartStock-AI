import { addStaffNotification } from "./staffService";
export const NOTIFICATION_EVENT = "smartstock:notification";

export function emitNotification(payload) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(NOTIFICATION_EVENT, { detail: payload }),
  );
}

export const notifyOrderCreated = ({ id, customer, total } = {}) =>
  emitNotification({
    type: "order",
    priority: "important",
    title: "New Order Received",
    description: `A new order ${id || ""} has been placed${customer ? ` by ${customer}` : ""}${total ? ` (total: ${total})` : ""}.`,
    target: "/admin/orders",
    icon: "shopping-cart",
  });

export const notifyOrderDelivered = ({ id, customer } = {}) =>
  emitNotification({
    type: "order",
    priority: "info",
    title: "Order Delivered",
    description: `Order ${id || ""} has been delivered${customer ? ` to ${customer}` : ""}.`,
    target: "/admin/orders",
    icon: "check-circle",
  });

export const notifyRentalDue = ({ dress, customer, days = 1 } = {}) =>
  emitNotification({
    type: "rental",
    priority: "warning",
    title: "Rental Return Due Soon",
    description: `${dress || "A rented dress"} ${customer ? `rented by ${customer} ` : ""}is due in ${days} day${days === 1 ? "" : "s"}.`,
    target: "/admin/rentals",
    icon: "calendar-clock",
  });

export const notifyLowStock = ({ dress, quantity = 0, threshold = 5 } = {}) =>
  emitNotification({
    type: "system",
    priority: "warning",
    title: "Low Stock Alert",
    description: `${dress || "An item"} is running low (${quantity} left; alert threshold ${threshold}).`,
    target: "/admin/inventory",
    icon: "package",
  });

export const notifyOutOfStock = ({ dress } = {}) =>
  emitNotification({
    type: "system",
    priority: "important",
    title: "Out of Stock",
    description: `${dress || "An item"} is now out of stock.`,
    target: "/admin/inventory",
    icon: "package-x",
  });

export const notifyCustomerRegistered = ({ customer } = {}) => {
  const name = customer || "A new customer";

  emitNotification({
    type: "customer",
    priority: "info",
    title: "New Customer Registered",
    description: `${name} has registered.`,
    target: "/admin/customers",
    icon: "user-round-plus",
  });

  addStaffNotification({
    title: "New Customer Registered",
    message: `${name} has been added to the customer directory.`,
    type: "customer",
  });
};

export const notifyStaffActivity = ({
  staff,
  action = "updated their profile",
} = {}) =>
  emitNotification({
    type: "system",
    priority: "info",
    title: "Staff Activity",
    description: `${staff || "A staff member"} ${action}.`,
    target: "/admin/staff",
    icon: "users",
  });
