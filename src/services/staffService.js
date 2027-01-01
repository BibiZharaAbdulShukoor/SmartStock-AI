const STORAGE_KEY = "smartstock_staff_data_v1";

const seedData = {
  staff: {
    id: "STF-001",
    name: "Sara Ahmad",
    email: "sara@smartstock.ai",
    role: "Sales Assistant",
    avatar: "",
    department: "Sales",
  },

  tasks: [
    {
      id: "T-1001",
      title: "Prepare Order #1248",
      description:
        "Prepare the selected evening dress and check its accessories.",
      dueDate: "2026-12-19",
      priority: "High",
      status: "Pending",
    },
    {
      id: "T-1002",
      title: "Check Dress Inventory",
      description: "Verify the stock quantity of today's selected dresses.",
      dueDate: "2026-12-19",
      priority: "Medium",
      status: "In Progress",
    },
    {
      id: "T-1003",
      title: "Contact Customer",
      description: "Confirm the customer's fitting appointment.",
      dueDate: "2026-12-18",
      priority: "Low",
      status: "Completed",
    },
    {
      id: "T-1004",
      title: "Prepare Rental Dress",
      description: "Inspect and steam the dress before pickup.",
      dueDate: "2026-12-20",
      priority: "High",
      status: "Pending",
    },
    {
      id: "T-1005",
      title: "Update Customer Notes",
      description: "Add the customer's preferred fitting time.",
      dueDate: "2026-12-20",
      priority: "Low",
      status: "In Progress",
    },
  ],

  orders: [
    {
      id: "1248",
      customer: "Amina Rahimi",
      dress: "Emerald Evening Gown",
      date: "2026-12-19",
      status: "Preparing",
    },
    {
      id: "1245",
      customer: "Maryam Noor",
      dress: "Pearl Bridal Dress",
      date: "2026-12-18",
      status: "Processing",
    },
    {
      id: "1239",
      customer: "Laila Ahmad",
      dress: "Rose Gold Party Dress",
      date: "2026-12-16",
      status: "Ready",
    },
    {
      id: "1235",
      customer: "Zahra Karim",
      dress: "Classic Black Gown",
      date: "2026-12-15",
      status: "Delivered",
    },
  ],

  rentals: [
    {
      id: "R102",
      customer: "Farah Sadiqi",
      dress: "Lavender Evening Dress",
      pickupDate: "2026-12-20",
      returnDate: "2026-12-23",
      status: "Preparing",
    },
    {
      id: "R099",
      customer: "Nadia Safi",
      dress: "Golden Bridal Dress",
      pickupDate: "2026-12-19",
      returnDate: "2026-12-22",
      status: "Ready for Pickup",
    },
    {
      id: "R094",
      customer: "Huma Yousufi",
      dress: "Blue Party Dress",
      pickupDate: "2026-12-17",
      returnDate: "2026-12-20",
      status: "Rented",
    },
  ],

  customers: [
    {
      id: "C-201",
      name: "Amina Rahimi",
      email: "amina@example.com",
      phone: "+93 700 111 222",
      joined: "2026-12-10",
      notes: "Prefers afternoon appointments.",
    },
    {
      id: "C-202",
      name: "Maryam Noor",
      email: "maryam@example.com",
      phone: "+93 700 222 333",
      joined: "2026-12-12",
      notes: "Interested in bridal dresses.",
    },
    {
      id: "C-203",
      name: "Farah Sadiqi",
      email: "farah@example.com",
      phone: "+93 700 333 444",
      joined: "2026-12-15",
      notes: "Rental customer.",
    },
  ],

  activity: [
    {
      id: "A-1",
      text: "Order #1248 marked as Preparing.",
      time: "Today, 10:35 AM",
      type: "order",
    },
    {
      id: "A-2",
      text: "Rental #R102 preparation started.",
      time: "Today, 09:50 AM",
      type: "rental",
    },
    {
      id: "A-3",
      text: "Customer Amina Rahimi viewed.",
      time: "Yesterday, 04:20 PM",
      type: "customer",
    },
    {
      id: "A-4",
      text: "Inventory check task updated.",
      time: "Yesterday, 02:15 PM",
      type: "task",
    },
  ],

  notifications: [
    {
      id: "N-1",
      title: "New task assigned to you",
      message: "Prepare Order #1248 before pickup.",
      time: "10 minutes ago",
      read: false,
      type: "task",
    },
    {
      id: "N-2",
      title: "Rental return scheduled",
      message: "Rental #R094 is due to be returned tomorrow.",
      time: "1 hour ago",
      read: false,
      type: "rental",
    },
    {
      id: "N-3",
      title: "Task updated",
      message: "Your inventory check task is now in progress.",
      time: "Yesterday",
      read: true,
      type: "info",
    },
  ],

  performance: [
    { month: "Jul", tasks: 12, orders: 8 },
    { month: "Aug", tasks: 16, orders: 10 },
    { month: "Sep", tasks: 18, orders: 12 },
    { month: "Oct", tasks: 21, orders: 14 },
    { month: "Nov", tasks: 19, orders: 16 },
    { month: "Dec", tasks: 24, orders: 18 },
  ],
};

// =====================================
// STORAGE
// =====================================

function read() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seedData));
      return structuredClone(seedData);
    }

    const saved = JSON.parse(raw);

    return {
      ...structuredClone(seedData),
      ...saved,

      staff: {
        ...seedData.staff,
        ...(saved.staff || {}),
      },

      tasks: Array.isArray(saved.tasks)
        ? saved.tasks
        : structuredClone(seedData.tasks),

      orders: Array.isArray(saved.orders)
        ? saved.orders
        : structuredClone(seedData.orders),

      rentals: Array.isArray(saved.rentals)
        ? saved.rentals
        : structuredClone(seedData.rentals),

      customers: Array.isArray(saved.customers)
        ? saved.customers
        : structuredClone(seedData.customers),

      activity: Array.isArray(saved.activity)
        ? saved.activity
        : structuredClone(seedData.activity),

      notifications: Array.isArray(saved.notifications)
        ? saved.notifications
        : structuredClone(seedData.notifications),

      performance: Array.isArray(saved.performance)
        ? saved.performance
        : structuredClone(seedData.performance),
    };
  } catch (error) {
    console.error("Staff storage read error:", error);
    return structuredClone(seedData);
  }
}

function write(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

  window.dispatchEvent(new Event("smartstock-staff-updated"));

  return data;
}

// =====================================
// HELPERS
// =====================================

function addActivity(data, text, type) {
  data.activity = Array.isArray(data.activity) ? data.activity : [];

  data.activity.unshift({
    id: `A-${Date.now()}`,
    text,
    timestamp: new Date().toISOString(),
    time: "Just now",
    type,
  });
}

// =====================================
// NOTIFICATION CREATION
// =====================================

export function addStaffNotification({
  title,
  message,
  type = "info",
  target = "",
}) {
  const data = read();

  data.notifications = Array.isArray(data.notifications)
    ? data.notifications
    : [];

  const notification = {
    id: `N-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    title,
    message,
    type,
    target,
    time: "Just now",
    read: false,
    createdAt: new Date().toISOString(),
  };

  data.notifications.unshift(notification);

  write(data);

  return notification;
}

// =====================================
// STAFF PROFILE
// =====================================

export function getStaffData() {
  return read();
}

export function getStaffProfile() {
  const savedProfile = read().staff;

  try {
    const rawUser =
      sessionStorage.getItem("smartstock_current_user") ||
      localStorage.getItem("smartstock_current_user");

    if (!rawUser) return savedProfile;

    const currentUser = JSON.parse(rawUser);
    const role = String(currentUser.role || "").toLowerCase();

    return {
      ...savedProfile,

      id: currentUser.uid || currentUser.id || savedProfile.id,

      name:
        currentUser.fullName ||
        currentUser.displayName ||
        currentUser.name ||
        savedProfile.name,

      email: currentUser.email || savedProfile.email,

      role:
        role === "manager"
          ? "Manager"
          : role === "staff"
            ? "Staff"
            : savedProfile.role,

      avatar: currentUser.image || currentUser.avatar || savedProfile.avatar,

      department: currentUser.department || savedProfile.department,
    };
  } catch (error) {
    console.error("Error loading staff profile:", error);
    return savedProfile;
  }
}

export function updateStaffProfile(patch) {
  const data = read();

  data.staff = {
    ...data.staff,
    ...patch,
  };

  write(data);

  return data.staff;
}

// =====================================
// TASKS
// =====================================

export function getTasks() {
  return read().tasks;
}
// =====================================
// ADMIN ASSIGNED TASKS
// =====================================

export function getAssignedTasks() {
  const staff = getStaffProfile();

  if (!staff?.id) return [];

  const staffId = String(staff.id);

  // Read orders assigned by admin
  let orders = [];

  try {
    const rawOrders = localStorage.getItem("smartstock_orders");
    orders = rawOrders ? JSON.parse(rawOrders) : [];
  } catch (error) {
    console.error("Error reading assigned orders:", error);
  }

  // Read rentals assigned by admin
  const rentals = readSharedRentals();

  const assignedOrders = (Array.isArray(orders) ? orders : [])
    .filter(
      (order) =>
        String(order.assignedStaffId || "") === staffId && !order.isArchived,
    )
    .map((order) => ({
      id: `order-${order.id || order.orderNumber}`,
      originalId: order.id || order.orderNumber,
      title: `Prepare Order #${order.orderNumber || order.id}`,
      description:
        order.customerName ||
        order.customer?.name ||
        order.customer ||
        "Customer order",
      date:
        order.dueDate ||
        order.pickupDate ||
        order.orderDate ||
        order.createdAt ||
        "",
      priority: order.priority || "Medium",
      status: order.orderStatus || order.status || "Pending",
      type: "Order",
      target: "/staff/orders",
    }));

  const assignedRentals = rentals
    .filter((rental) => String(rental.assignedStaffId || "") === staffId)
    .map((rental) => ({
      id: `rental-${rental.id}`,
      originalId: rental.id,
      title: `Prepare Rental #${rental.id}`,
      description:
        rental.customerName ||
        rental.customer?.name ||
        rental.customer ||
        rental.dressName ||
        "Rental reservation",
      date: rental.pickupDate || rental.reservationDate || "",
      priority: rental.priority || "Medium",
      status: rental.status || "Pending",
      type: "Rental",
      target: "/staff/rentals",
    }));

  return [...assignedOrders, ...assignedRentals];
}
export function updateTask(id, patch) {
  const data = read();

  const task = data.tasks.find((item) => item.id === id);

  if (!task) return data.tasks;

  const oldStatus = task.status;

  Object.assign(task, patch);

  addActivity(data, `Task "${task.title}" updated.`, "task");

  if (patch.status && patch.status !== oldStatus) {
    data.notifications.unshift({
      id: `N-${Date.now()}`,
      title: "Task status updated",
      message: `${task.title} is now ${patch.status}.`,
      type: "task",
      target: "/staff/tasks",
      time: "Just now",
      read: false,
      createdAt: new Date().toISOString(),
    });
  }

  write(data);

  return data.tasks;
}

export function addTask(task) {
  const data = read();

  const newTask = {
    id: `T-${Date.now()}`,
    priority: "Medium",
    status: "Pending",
    ...task,
  };

  data.tasks.unshift(newTask);

  addActivity(data, `New task "${newTask.title}" added.`, "task");

  data.notifications.unshift({
    id: `N-${Date.now()}`,
    title: "New task added",
    message: `Task "${newTask.title}" has been added.`,
    type: "task",
    target: "/staff/tasks",
    time: "Just now",
    read: false,
    createdAt: new Date().toISOString(),
  });

  write(data);

  return data.tasks;
}

export function deleteTask(id) {
  const data = read();
  const task = data.tasks.find((item) => item.id === id);

  data.tasks = data.tasks.filter((item) => item.id !== id);

  if (task) {
    addActivity(data, `Task "${task.title || id}" deleted.`, "task");
  }

  write(data);

  return data.tasks;
}

// =====================================
// ORDERS
// =====================================

export function getOrders() {
  return read().orders;
}

export function updateOrder(id, status) {
  const data = read();

  const order = data.orders.find((item) => String(item.id) === String(id));

  if (!order) return data.orders;

  const oldStatus = order.status;

  order.status = status;

  addActivity(data, `Order #${id} status changed to ${status}.`, "order");

  if (oldStatus !== status) {
    data.notifications.unshift({
      id: `N-${Date.now()}`,
      title: "Order status updated",
      message: `Order #${id} is now ${status}.`,
      type: "order",
      target: "/staff/orders",
      time: "Just now",
      read: false,
      createdAt: new Date().toISOString(),
    });
  }

  write(data);

  return data.orders;
}

// =====================================
// RENTALS
// =====================================

function readSharedRentals() {
  try {
    const raw = localStorage.getItem("smartstock_rentals");
    const parsed = raw ? JSON.parse(raw) : [];

    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Error reading shared rentals:", error);
    return [];
  }
}

export function getRentals() {
  const staff = getStaffProfile();

  if (!staff?.id) return [];

  const rentals = readSharedRentals();
  const role = String(staff.role || "").toLowerCase();

  if (role === "admin" || role === "manager") {
    return rentals;
  }

  return rentals.filter(
    (rental) => String(rental.assignedStaffId || "") === String(staff.id),
  );
}

export function updateRental(id, status, patch = {}) {
  const staff = getStaffProfile();

  if (!staff?.id) return [];

  const rentals = readSharedRentals();

  const index = rentals.findIndex((rental) => String(rental.id) === String(id));

  if (index === -1) return [];

  const rental = rentals[index];

  const role = String(staff.role || "").toLowerCase();

  const isAssigned = String(rental.assignedStaffId || "") === String(staff.id);

  if (role !== "admin" && role !== "manager" && !isAssigned) {
    return getRentals();
  }

  const oldStatus = rental.status;

  rentals[index] = {
    ...rental,
    ...patch,
    ...(status ? { status } : {}),
  };

  localStorage.setItem("smartstock_rentals", JSON.stringify(rentals));

  const data = read();

  addActivity(
    data,
    `Rental #${id} updated${status ? `: ${status}` : ""}.`,
    "rental",
  );

  if (status && status !== oldStatus) {
    data.notifications.unshift({
      id: `N-${Date.now()}`,
      title: "Rental status updated",
      message: `Rental #${id} is now ${status}.`,
      type: "rental",
      target: "/staff/rentals",
      time: "Just now",
      read: false,
      createdAt: new Date().toISOString(),
    });
  }

  write(data);

  window.dispatchEvent(new Event("smartstock:data-updated"));

  return getRentals();
}

// =====================================
// CUSTOMERS
// =====================================

export function getCustomers() {
  return read().customers;
}

export function updateCustomer(id, patch) {
  const data = read();

  const customer = data.customers.find(
    (item) => String(item.id) === String(id),
  );

  if (!customer) return data.customers;

  Object.assign(customer, patch);

  addActivity(
    data,
    `Customer ${customer.name || id} information updated.`,
    "customer",
  );

  data.notifications.unshift({
    id: `N-${Date.now()}`,
    title: "Customer information updated",
    message: `${customer.name || "Customer"}'s information has been updated.`,
    type: "customer",
    target: "/staff/customers",
    time: "Just now",
    read: false,
    createdAt: new Date().toISOString(),
  });

  write(data);

  return data.customers;
}

// =====================================
// ACTIVITY
// =====================================

export function logStaffActivity(text, type = "order") {
  const data = read();

  addActivity(data, text, type);

  data.activity = data.activity.slice(0, 50);

  write(data);

  return data.activity;
}

export function getActivity() {
  return read().activity;
}

// =====================================
// NOTIFICATIONS
// =====================================

export function getNotifications() {
  return read().notifications;
}

export function markNotificationRead(id) {
  const data = read();

  data.notifications = data.notifications.map((notification) =>
    notification.id === id ? { ...notification, read: true } : notification,
  );

  write(data);

  return data.notifications;
}

export function markAllNotificationsRead() {
  const data = read();

  data.notifications = data.notifications.map((notification) => ({
    ...notification,
    read: true,
  }));

  write(data);

  return data.notifications;
}

// =====================================
// PERFORMANCE
// =====================================

export function getPerformance() {
  return read().performance;
}

// =====================================
// SUMMARY
// =====================================

export function getSummary() {
  const data = read();
  const rentals = getRentals();

  return {
    tasks: data.tasks.filter((item) => item.status !== "Completed").length,

    orders: data.orders.filter((item) => item.status !== "Delivered").length,

    rentals: rentals.filter(
      (item) => !["Returned", "Cancelled"].includes(item.status),
    ).length,

    completed: data.tasks.filter((item) => item.status === "Completed").length,
  };
}

// =====================================
// RESET DEMO DATA
// =====================================

export function resetStaffDemoData() {
  write(structuredClone(seedData));
}
