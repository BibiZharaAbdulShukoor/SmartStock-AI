import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ClipboardList,
  ShoppingBag,
  CalendarDays,
  CheckCircle2,
  Users,
} from "lucide-react";
import { getTasks, getRentals } from "../../../services/staffService";
import { getMyOrders } from "../../../services/staffOrderService";
import { getCustomers, subscribeCustomers } from "../../../data/customerStore";

const items = [
  {
    key: "tasks",
    label: "My Tasks",
    sub: "Tasks assigned to you",
    icon: ClipboardList,
    to: "/staff/tasks",
  },
  {
    key: "orders",
    label: "My Orders",
    sub: "Orders to take care of",
    icon: ShoppingBag,
    to: "/staff/orders",
  },
  {
    key: "rentals",
    label: "My Rentals",
    sub: "Active rental records",
    icon: CalendarDays,
    to: "/staff/rentals",
  },
  {
    key: "completed",
    label: "Completed Tasks",
    sub: "Tasks completed",
    icon: CheckCircle2,
    to: "/staff/tasks",
  },
  {
    key: "customers",
    label: "My Customers",
    sub: "Customers in the system",
    icon: Users,
    to: "/staff/customers",
  },
];

const normalize = (value) =>
  String(value || "")
    .trim()
    .toLowerCase();

function getDashboardSummary() {
  const tasks = getTasks();
  const orders = getMyOrders();
  const rentals = getRentals();

  return {
    tasks: tasks.filter((task) => normalize(task.status) !== "completed")
      .length,
    orders: orders.filter(
      (order) =>
        !["delivered", "completed", "cancelled", "returned"].includes(
          normalize(order.orderStatus || order.status),
        ),
    ).length,
    rentals: rentals.filter(
      (rental) => !["returned", "cancelled"].includes(normalize(rental.status)),
    ).length,
    completed: tasks.filter((task) => normalize(task.status) === "completed")
      .length,
    customers: getCustomers().length,
  };
}

export default function StaffSummary() {
  const [data, setData] = useState(getDashboardSummary);

  const refresh = useCallback(() => {
    setData(getDashboardSummary());
  }, []);

  useEffect(() => {
    const events = [
      "smartstock-staff-updated",
      "smartstock-orders-updated",
      "smartstock:data-updated",
      "storage",
    ];

    events.forEach((event) => window.addEventListener(event, refresh));
    const unsubscribe = subscribeCustomers(refresh);

    return () => {
      events.forEach((event) => window.removeEventListener(event, refresh));
      unsubscribe?.();
    };
  }, [refresh]);

  return (
    <div className="mb-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
      {items.map(({ key, label, sub, icon: Icon, to }) => (
        <Link
          key={key}
          to={to}
          className="card flex items-center gap-4 p-5 transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--primary)]"
        >
          <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-[var(--light-beige)] text-[var(--primary)]">
            <Icon size={22} />
          </div>
          <div className="min-w-0">
            <p className="text-sm text-[var(--text-secondary)]">{label}</p>
            <p className="mt-0.5 text-2xl font-bold text-[var(--heading)]">
              {data[key]}
            </p>
            <p className="mt-1 truncate text-xs text-[var(--text-secondary)]">
              {sub}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}
