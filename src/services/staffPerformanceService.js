import {
  getStaffProfile,
  getTasks,
  getRentals,
} from "./staffService";
import { getMyOrders } from "./staffOrderService";

const normalize = (value) =>
  String(value ?? "").trim().toLowerCase();

const isCompleted = (status) =>
  ["completed", "complete", "delivered"].includes(normalize(status));

const isActiveOrder = (status) =>
  ![
    "completed",
    "complete",
    "delivered",
    "cancelled",
    "canceled",
    "archived",
  ].includes(normalize(status));

const isActiveRental = (status) =>
  ["active", "rented", "overdue"].includes(normalize(status));

const toDate = (value) => {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
};

const sameId = (a, b) =>
  Boolean(a && b && String(a) === String(b));

const matchesStaff = (record, staff) => {
  if (!record || !staff) return false;

  const ids = [
    record.staffId,
    record.assignedStaffId,
    record.assignedToId,
    record.completedByStaffId,
    record.assignedTo?.id,
    record.assignedStaff?.id,
  ];

  const emails = [
    record.staffEmail,
    record.assignedStaffEmail,
    record.completedByStaffEmail,
    record.assignedTo?.email,
    record.assignedStaff?.email,
  ];

  const names = [
    record.staffName,
    record.assignedStaffName,
    record.completedByStaffName,
    typeof record.assignedStaff === "string"
      ? record.assignedStaff
      : "",
    typeof record.assignedTo === "string"
      ? record.assignedTo
      : "",
  ];

  return (
    ids.some((id) => sameId(id, staff.id)) ||
    emails.some(
      (email) =>
        staff.email &&
        normalize(email) === normalize(staff.email),
    ) ||
    names.some(
      (name) =>
        staff.name &&
        normalize(name) === normalize(staff.name),
    )
  );
};

const matchesActor = (actor, staff) =>
  Boolean(
    actor &&
      staff &&
      (
        normalize(actor) === normalize(staff.name) ||
        sameId(actor, staff.id)
      ),
  );

const inRange = (value, start, end) => {
  const date = toDate(value);
  if (!date) return false;

  return (!start || date >= start) && (!end || date <= end);
};

const getTaskDate = (task) =>
  normalize(task.status) === "completed"
    ? task.completedAt || task.updatedAt || task.createdAt
    : task.createdAt || task.updatedAt;

const getTaskCompletionDate = (task) =>
  task.completedAt || task.updatedAt;

const getOrderDate = (order) =>
  order.deliveredAt ||
  [...(Array.isArray(order.orderHistory) ? order.orderHistory : [])]
    .reverse()
    .find((item) =>
      /delivered|completed/i.test(item.action || ""),
    )?.date ||
  order.createdAt;

const getRentalDate = (rental) =>
  rental.actualReturnDate ||
  rental.returnCondition?.recordedAt ||
  rental.pickupCondition?.recordedAt ||
  rental.pickupDate ||
  rental.createdAt ||
  rental.updatedAt;

const makeActivity = (id, type, text, timestamp) => ({
  id,
  type,
  text,
  timestamp,
});

const getTaskActivity = (tasks) => {
  const result = [];

  tasks.forEach((task) => {
    if (task.createdAt) {
      result.push(
        makeActivity(
          `${task.id}-created`,
          "task",
          `Task "${task.title || "Personal task"}" created.`,
          task.createdAt,
        ),
      );
    }

    if (
      normalize(task.status) === "completed" &&
      (task.completedAt || task.updatedAt)
    ) {
      result.push(
        makeActivity(
          `${task.id}-completed`,
          "task",
          `Task "${task.title || "Personal task"}" completed.`,
          task.completedAt || task.updatedAt,
        ),
      );
    }
  });

  return result;
};

const getOrderActivity = (orders, staff) => {
  const result = [];

  orders.forEach((order) => {
    const history = Array.isArray(order.orderHistory)
      ? order.orderHistory
      : [];

    history.forEach((item, index) => {
      if (!matchesActor(item.actor, staff)) return;
      if (!item.date || !item.action) return;

      result.push(
        makeActivity(
          item.id || `${order.id}-history-${index}`,
          "order",
          `Order #${order.orderNumber || order.id}: ${item.action}.`,
          item.date,
        ),
      );
    });
  });

  return result;
};

const getRentalActivity = (rentals, staff) => {
  const result = [];

  rentals.forEach((rental) => {
    const title = `Rental #${rental.id}`;

    const histories = [
      ...(Array.isArray(rental.activityHistory)
        ? rental.activityHistory
        : []),
      ...(Array.isArray(rental.reinspectionHistory)
        ? rental.reinspectionHistory
        : []),
      rental.pickupCondition
        ? [{
            ...rental.pickupCondition,
            text: "Pickup condition recorded.",
          }]
        : null,
      rental.returnCondition
        ? [{
            ...rental.returnCondition,
            text: "Return condition recorded.",
          }]
        : null,
    ].filter(Boolean);

    histories.forEach((item, index) => {
      if (!matchesStaff(item, staff)) return;

      const timestamp =
        item.timestamp || item.recordedAt || item.date;

      if (!timestamp) return;

      result.push(
        makeActivity(
          item.id || `${rental.id}-activity-${index}`,
          "rental",
          item.text || item.action || `${title} updated.`,
          timestamp,
        ),
      );
    });
  });

  return result;
};

export function getStaffPerformance({
  startDate = null,
  endDate = null,
} = {}) {
  const staff = getStaffProfile();

  const empty = {
    staff: staff?.id ? staff : null,
    tasks: [],
    orders: [],
    rentals: [],
    activity: [],
    monthly: [],
    metrics: {
      completedTasks: 0,
      pendingTasks: 0,
      taskRate: 0,
      completedOrders: 0,
      activeOrders: 0,
      completedRentals: 0,
      activeRentals: 0,
      overdueRentals: 0,
    },
  };

  if (!staff?.id) return empty;

  const start = startDate ? toDate(startDate) : null;
  const end = endDate ? toDate(endDate) : null;

  if (end) end.setHours(23, 59, 59, 999);

  const allTasks = getTasks();
  const ownedTasks = allTasks.filter((task) =>
    matchesStaff(task, staff),
  );

  const orders = getMyOrders();
  const rentals = getRentals();

  const tasks = ownedTasks.filter((task) =>
    inRange(getTaskDate(task), start, end),
  );

  const filteredOrders = orders.filter((order) =>
    inRange(getOrderDate(order), start, end),
  );

  const filteredRentals = rentals.filter((rental) =>
    inRange(getRentalDate(rental), start, end),
  );

  const completedTasks = tasks.filter(
    (task) => normalize(task.status) === "completed",
  ).length;

  const pendingTasks = tasks.filter(
    (task) => normalize(task.status) !== "completed",
  ).length;

  const completedOrders = filteredOrders.filter((order) =>
    isCompleted(order.orderStatus || order.status),
  ).length;

  const activeOrders = filteredOrders.filter((order) =>
    isActiveOrder(order.orderStatus || order.status),
  ).length;

  const completedRentals = filteredRentals.filter((rental) =>
    ["returned", "completed"].includes(normalize(rental.status)),
  ).length;

  const activeRentals = filteredRentals.filter((rental) =>
    isActiveRental(rental.status),
  ).length;

  const overdueRentals = filteredRentals.filter(
    (rental) => normalize(rental.status) === "overdue",
  ).length;

  const totalTasks = completedTasks + pendingTasks;

  const activity = [
    ...getTaskActivity(ownedTasks),
    ...getOrderActivity(orders, staff),
    ...getRentalActivity(rentals, staff),
  ]
    .filter((item) => inRange(item.timestamp, start, end))
    .sort(
      (a, b) =>
        new Date(b.timestamp).getTime() -
        new Date(a.timestamp).getTime(),
    );

  const completedDates = [
    ...ownedTasks
      .filter((task) => normalize(task.status) === "completed")
      .map(getTaskCompletionDate),
    ...orders
      .filter((order) =>
        isCompleted(order.orderStatus || order.status),
      )
      .map(getOrderDate),
    ...rentals
      .filter((rental) =>
        ["returned", "completed"].includes(normalize(rental.status)),
      )
      .map(getRentalDate),
  ]
    .map(toDate)
    .filter(Boolean)
    .filter((date) => inRange(date, start, end));

  const now = new Date();
  const chartEnd = end || now;
  const earliest = completedDates.length
    ? new Date(Math.min(...completedDates.map((date) => date.getTime())))
    : chartEnd;

  let chartStart = start
    ? new Date(start.getFullYear(), start.getMonth(), 1)
    : new Date(earliest.getFullYear(), earliest.getMonth(), 1);

  const chartEndMonth = new Date(
    chartEnd.getFullYear(),
    chartEnd.getMonth(),
    1,
  );

  const months = [];
  const cursor = new Date(chartStart);

  while (cursor <= chartEndMonth && months.length < 13) {
    months.push(new Date(cursor));
    cursor.setMonth(cursor.getMonth() + 1);
  }

  if (!start && months.length > 12) months.shift();

  const monthly = months.map((monthDate) => {
    const year = monthDate.getFullYear();
    const month = monthDate.getMonth();

    const inMonth = (value) => {
      const date = toDate(value);
      return (
        date &&
        date.getFullYear() === year &&
        date.getMonth() === month &&
        inRange(date, start, end)
      );
    };

    return {
      month: monthDate.toLocaleDateString("en-US", {
        month: "short",
        year: "2-digit",
      }),
      tasks: ownedTasks.filter(
        (task) =>
          normalize(task.status) === "completed" &&
          inMonth(getTaskCompletionDate(task)),
      ).length,
      orders: orders.filter(
        (order) =>
          isCompleted(order.orderStatus || order.status) &&
          inMonth(getOrderDate(order)),
      ).length,
      rentals: rentals.filter(
        (rental) =>
          ["returned", "completed"].includes(normalize(rental.status)) &&
          inMonth(getRentalDate(rental)),
      ).length,
    };
  });

  return {
    staff,
    tasks,
    orders: filteredOrders,
    rentals: filteredRentals,
    activity,
    monthly,
    metrics: {
      completedTasks,
      pendingTasks,
      taskRate: totalTasks
        ? Math.round((completedTasks / totalTasks) * 100)
        : 0,
      completedOrders,
      activeOrders,
      completedRentals,
      activeRentals,
      overdueRentals,
    },
  };
}
