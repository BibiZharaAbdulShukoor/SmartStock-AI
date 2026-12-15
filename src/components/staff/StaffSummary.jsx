import { Users, UserCheck, Coffee, Star } from "lucide-react";

import StaffSummaryCard from "./StaffSummaryCard";

export default function StaffSummary({ staff }) {
  const total = staff.length;

  const active = staff.filter((person) => person.status === "Active").length;

  const onLeave = staff.filter((person) => person.status === "On Leave").length;

  const admins = staff.filter((person) => person.role === "Admin").length;

  const cards = [
    {
      title: "Total Staff",
      value: total,
      change: "↑ 9% from last month",
      icon: Users,
      color: "gold",
    },
    {
      title: "Active Staff",
      value: active,
      change: "↑ 11% from last month",
      icon: UserCheck,
      color: "green",
    },
    {
      title: "On Leave",
      value: onLeave,
      change: "↓ 50% from last month",
      icon: Coffee,
      color: "orange",
    },
    {
      title: "Admins",
      value: admins,
      change: "↑ 0% from last month",
      icon: Star,
      color: "brown",
    },
  ];

  return (
    <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <StaffSummaryCard key={card.title} {...card} />
      ))}
    </div>
  );
}
