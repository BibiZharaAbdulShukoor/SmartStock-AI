import {
  ClipboardList,
  Clock3,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import StaffSummaryCard from "../dashboard/StaffSummaryCard";

export default function RentalSummary({
  totalAssigned = 0,
  active = 0,
  returned = 0,
  overdue = 0,
}) {
  const cards = [
    {
      label: "Total Assigned",
      value: totalAssigned,
      description: "Rentals assigned to you",
      icon: ClipboardList,
    },
    {
      label: "Active Rentals",
      value: active,
      description: "Currently with customers",
      icon: Clock3,
    },
    {
      label: "Returned",
      value: returned,
      description: "Successfully returned",
      icon: CheckCircle2,
    },
    {
      label: "Overdue",
      value: overdue,
      description: "Require your attention",
      icon: AlertTriangle,
    },
  ];

  return (
    <section
      aria-label="Rental summary"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      <style>{`
        @keyframes rentalCardEnter {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .rental-card-enter {
          animation: rentalCardEnter 0.55s ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .rental-card-enter {
            animation: none;
          }
        }
      `}</style>

      {cards.map((card, index) => (
        <div
          key={card.label}
          className="rental-card-enter group transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg"
          style={{ animationDelay: `${index * 110}ms` }}
        >
          <div className="transition-transform duration-300 group-hover:scale-[1.02]">
            <StaffSummaryCard {...card} />
          </div>
        </div>
      ))}
    </section>
  );
}
