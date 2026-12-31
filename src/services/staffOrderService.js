import { getOrders, updateOrder } from "./storage/orderStorage";
import { getStaffProfile, logStaffActivity } from "./staffService";

const ACTIVE = [
  "Pending",
  "Confirmed",
  "Processing",
  "Preparing",
  "Ready",
  "Shipped",
  "Delivered",
  "Completed",
  "Cancelled",
];
const FLOW = {
  Pending: ["Confirmed"],
  Confirmed: ["Processing"],
  Processing: ["Preparing"],
  Preparing: ["Ready"],
  Ready: ["Shipped", "Delivered"],
  Shipped: ["Delivered"],
  Delivered: [],
  Completed: [],
  Cancelled: [],
};
const norm = (v) =>
  String(v ?? "")
    .trim()
    .toLowerCase();
export const getCurrentStaffIdentity = () => {
  const profile = getStaffProfile() || {};
  let auth = {};
  for (const key of [
    "smartstock_user",
    "user",
    "currentUser",
    "smartstock_auth",
  ]) {
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || "null");
      if (parsed) {
        auth = parsed.user || parsed;
        break;
      }
    } catch {}
  }
  return {
    id: profile.id || auth.id || auth.userId || auth.staffId || "",
    email: profile.email || auth.email || "",
    name: profile.name || auth.fullName || auth.name || "",
  };
};
const isAssigned = (order, staff) => {
  const ids = [
    order.assignedStaffId,
    order.staffId,
    order.assignedToId,
    order.assignedTo?.id,
    order.assignedStaff?.id,
  ]
    .filter(Boolean)
    .map(norm);
  const emails = [
    order.assignedStaffEmail,
    order.assignedTo?.email,
    order.assignedStaff?.email,
  ]
    .filter(Boolean)
    .map(norm);
  const names = [
    typeof order.assignedStaff === "string" ? order.assignedStaff : "",
    typeof order.assignedTo === "string" ? order.assignedTo : "",
    order.assignedStaffName,
  ]
    .filter(Boolean)
    .map(norm);
  return (
    (!!staff.id && ids.includes(norm(staff.id))) ||
    (!!staff.email && emails.includes(norm(staff.email))) ||
    (!!staff.name && names.includes(norm(staff.name)))
  );
};
export const getMyOrders = () => {
  const staff = getCurrentStaffIdentity();
  if (!staff.id && !staff.email && !staff.name) return [];
  return getOrders().filter((o) => !o.isArchived && isAssigned(o, staff));
};
export const canStaffChangeStatus = (current, next) =>
  (FLOW[current] || []).includes(next);
export const updateMyOrderStatus = (
  orderId,
  nextStatus,
  note = "",
  checklist = null,
) => {
  const staff = getCurrentStaffIdentity();
  const order = getOrders().find((o) => o.id === orderId);
  if (!order || !isAssigned(order, staff) || order.isArchived)
    return { ok: false, reason: "This order is not assigned to your account." };
  if (
    !ACTIVE.includes(nextStatus) ||
    !canStaffChangeStatus(order.orderStatus, nextStatus)
  )
    return { ok: false, reason: "This status transition is not permitted." };
  if (
    nextStatus === "Delivered" &&
    (!checklist || !Object.values(checklist).every(Boolean))
  )
    return {
      ok: false,
      reason:
        "Complete every preparation checklist item before confirming delivery.",
    };
  const now = new Date().toISOString();
  const history = [
    ...(order.orderHistory || []),
    {
      id: `HIS-${Date.now()}`,
      action: `Status changed to ${nextStatus}`,
      note,
      date: now,
      actor: staff.name || staff.id,
    },
  ];
  const patch = {
    orderStatus: nextStatus,
    orderHistory: history,
    staffPreparation: checklist
      ? { ...(order.staffPreparation || {}), ...checklist }
      : order.staffPreparation,
    updatedAt: now,
  };
  if (nextStatus === "Delivered") patch.deliveredAt = now;

  const saved = updateOrder(orderId, patch);
  if (saved) {
    logStaffActivity(
      `Order #${order.orderNumber || order.id} status changed to ${nextStatus}.`,
      "order",
    );
  }
  return {
    ok: saved,
    reason: "Unable to save order status.",
  };
};
export const updateMyOrderNotes = (orderId, notes) => {
  const staff = getCurrentStaffIdentity();
  const order = getOrders().find((o) => o.id === orderId);
  if (!order || !isAssigned(order, staff) || order.isArchived) return false;
  const now = new Date().toISOString();
  const saved = updateOrder(orderId, {
    staffInternalNotes: notes,
    updatedAt: now,
    orderHistory: [
      ...(order.orderHistory || []),
      {
        id: `HIS-${Date.now()}`,
        action: "Staff internal notes updated",
        note: "Staff updated internal preparation notes.",
        date: now,
        actor: staff.name || staff.id,
      },
    ],
  });

  if (saved) {
    logStaffActivity(
      `Internal notes updated for Order #${order.orderNumber || order.id}.`,
      "order",
    );
  }
  return saved;
};
export const getStaffOrderFlow = () => FLOW;
