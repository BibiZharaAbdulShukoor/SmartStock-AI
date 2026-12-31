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

function read() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seedData));
      return structuredClone(seedData);
    }
    return { ...structuredClone(seedData), ...JSON.parse(raw) };
  } catch {
    return structuredClone(seedData);
  }
}
function write(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  window.dispatchEvent(new Event("smartstock-staff-updated"));
  return data;
}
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
  const d = read();
  d.staff = { ...d.staff, ...patch };
  write(d);
  return d.staff;
}
export function getTasks() {
  return read().tasks;
}
export function updateTask(id, patch) {
  const d = read();
  const task = d.tasks.find((x) => x.id === id);

  if (!task) return d.tasks;

  d.tasks = d.tasks.map((x) => (x.id === id ? { ...x, ...patch } : x));

  d.activity = Array.isArray(d.activity) ? d.activity : [];
  d.activity.unshift({
    id: `A-${Date.now()}`,
    text: `Task "${task.title || id}" updated.`,
    timestamp: new Date().toISOString(),
    time: "Just now",
    type: "task",
  });

  write(d);
  return d.tasks;
}
export function addTask(task) {
  const d = read();
  d.tasks.unshift({
    id: `T-${Date.now()}`,
    priority: "Medium",
    status: "Pending",
    ...task,
  });

  d.activity = Array.isArray(d.activity) ? d.activity : [];
  d.activity.unshift({
    id: `A-${Date.now()}`,
    text: `Task "${task.title || "New task"}" created.`,
    timestamp: new Date().toISOString(),
    time: "Just now",
    type: "task",
  });

  write(d);
  return d.tasks;
}

export function deleteTask(id) {
  const d = read();
  const task = d.tasks.find((x) => x.id === id);
  d.tasks = d.tasks.filter((x) => x.id !== id);

  if (task) {
    d.activity = Array.isArray(d.activity) ? d.activity : [];
    d.activity.unshift({
      id: `A-${Date.now()}`,
      text: `Task "${task.title || id}" deleted.`,
      timestamp: new Date().toISOString(),
      time: "Just now",
      type: "task",
    });
  }

  write(d);
  return d.tasks;
}

export function getOrders() {
  return read().orders;
}
export function updateOrder(id, status) {
  const d = read();
  d.orders = d.orders.map((x) => (x.id === id ? { ...x, status } : x));
  d.activity.unshift({
    id: `A-${Date.now()}`,
    text: `Order #${id} status changed to ${status}.`,
    timestamp: new Date().toISOString(),
    time: "Just now",
    type: "order",
  });
  write(d);
  return d.orders;
}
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

  if (role === "admin") return rentals;

  return rentals.filter(
    (rental) => String(rental.assignedStaffId || "") === String(staff.id)
  );
}

export function updateRental(id, status, patch = {}) {
  const staff = getStaffProfile();
  if (!staff?.id) return [];

  const rentals = readSharedRentals();
  const index = rentals.findIndex(
    (rental) => String(rental.id) === String(id)
  );

  if (index === -1) return [];

  const rental = rentals[index];
  const role = String(staff.role || "").toLowerCase();
  const isAssigned =
    String(rental.assignedStaffId || "") === String(staff.id);

  if (role !== "admin" && !isAssigned) return getRentals();

  rentals[index] = {
    ...rental,
    ...patch,
    ...(status ? { status } : {}),
  };

  localStorage.setItem("smartstock_rentals", JSON.stringify(rentals));

  const d = read();
  d.activity = Array.isArray(d.activity) ? d.activity : [];
  d.activity.unshift({
    id: `A-${Date.now()}`,
    text: `Rental #${id} updated${status ? `: ${status}` : ""}.`,
    timestamp: new Date().toISOString(),
    time: "Just now",
    type: "rental",
  });

  write(d);
  window.dispatchEvent(new Event("smartstock:data-updated"));

  return getRentals();
}
export function getCustomers() {
  return read().customers;
}
export function updateCustomer(id, patch) {
  const d = read();
  d.customers = d.customers.map((x) => (x.id === id ? { ...x, ...patch } : x));
  write(d);
  return d.customers;
}
export function logStaffActivity(text, type = "order") {
  const d = read();
  d.activity = Array.isArray(d.activity) ? d.activity : [];
  d.activity.unshift({
    id: `A-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    text,
    timestamp: new Date().toISOString(),
    time: "Just now",
    type,
  });
  d.activity = d.activity.slice(0, 50);
  write(d);
  return d.activity;
}

export function getActivity() {
  return read().activity;
}
export function getNotifications() {
  return read().notifications;
}
export function markNotificationRead(id) {
  const d = read();
  d.notifications = d.notifications.map((n) =>
    n.id === id ? { ...n, read: true } : n,
  );
  write(d);
  return d.notifications;
}
export function markAllNotificationsRead() {
  const d = read();
  d.notifications = d.notifications.map((n) => ({ ...n, read: true }));
  write(d);
  return d.notifications;
}
export function getPerformance() {
  return read().performance;
}
export function getSummary() {
  const d = read();
  const rentals = getRentals();

  return {
    tasks: d.tasks.filter((x) => x.status !== "Completed").length,
    orders: d.orders.filter((x) => x.status !== "Delivered").length,
    rentals: rentals.filter(
      (x) => !["Returned", "Cancelled"].includes(x.status)
    ).length,
    completed: d.tasks.filter((x) => x.status === "Completed").length,
  };
}
export function resetStaffDemoData() {
  write(structuredClone(seedData));
}
export function addStaffNotification({ title, message, type = "info" } = {}) {
  const d = read();

  d.notifications = [
    {
      id: `N-${Date.now()}`,
      title,
      message,
      time: "Just now",
      read: false,
      type,
    },
    ...(d.notifications || []),
  ];

  write(d);
  return d.notifications;
}
