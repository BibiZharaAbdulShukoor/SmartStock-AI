import {
  ClipboardCheck,
  Clock3,
  PackageCheck,
  CalendarCheck,
} from "lucide-react";
import PerformanceStatCard from "./PerformanceStatCard";

export default function PerformanceOverview({ metrics }) {
  const cards = [
    {
      title: "Completed Tasks",
      value: metrics.completedTasks,
      subtitle: `${metrics.taskRate}% completion rate`,
      icon: <ClipboardCheck size={20} />,
      tone: "sage",
    },
    {
      title: "Remaining Tasks",
      value: metrics.pendingTasks,
      subtitle: "Tasks not completed",
      icon: <Clock3 size={20} />,
      tone: "gold",
    },
    {
      title: "Completed Orders",
      value: metrics.completedOrders,
      subtitle: "Delivered or completed",
      icon: <PackageCheck size={20} />,
      tone: "cream",
    },
    {
      title: "Active Rentals",
      value: metrics.activeRentals,
      subtitle: `${metrics.overdueRentals} overdue`,
      icon: <CalendarCheck size={20} />,
      tone: "sage",
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <PerformanceStatCard key={card.title} {...card} />
      ))}
    </section>
  );
}
