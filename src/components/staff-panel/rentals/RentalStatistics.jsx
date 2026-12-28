import { BarChart3 } from "lucide-react";

export default function RentalStatistics({ rentals = [] }) {
  const months = Array.from({ length: 6 }, (_, index) => {
    const date = new Date();
    date.setMonth(date.getMonth() - (5 - index));

    return {
      key: `${date.getFullYear()}-${date.getMonth()}`,
      label: date.toLocaleDateString("en-US", { month: "short" }),
    };
  });

  const monthlyCounts = months.map((month) => ({
    ...month,
    count: rentals.filter((rental) => {
      const date = new Date(rental.createdAt || rental.pickupDate);
      return (
        !Number.isNaN(date.getTime()) &&
        `${date.getFullYear()}-${date.getMonth()}` === month.key
      );
    }).length,
  }));

  const maxCount = Math.max(1, ...monthlyCounts.map((item) => item.count));

  return (
    <section className="rental-statistics-enter rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-shadow duration-300 hover:shadow-md">
      <style>{`
        @keyframes rentalStatisticsEnter {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes rentalBarGrow {
          from {
            height: 0;
            opacity: 0.4;
          }
          to {
            opacity: 1;
          }
        }

        .rental-statistics-enter {
          animation: rentalStatisticsEnter 0.55s ease-out both;
        }

        .rental-bar-grow {
          animation: rentalBarGrow 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }

        @media (prefers-reduced-motion: reduce) {
          .rental-statistics-enter,
          .rental-bar-grow {
            animation: none;
          }
        }
      `}</style>

      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-xl bg-[var(--light-beige)] p-2 text-[var(--primary)] transition-transform duration-300 hover:rotate-6 hover:scale-110">
          <BarChart3 size={20} />
        </div>
        <div>
          <h2 className="font-semibold text-[var(--heading)]">
            Rental Statistics
          </h2>
          <p className="text-xs text-[var(--text-secondary)]">
            Last six months
          </p>
        </div>
      </div>

      <div className="flex h-40 items-end justify-between gap-3">
        {monthlyCounts.map((month, index) => (
          <div
            key={month.key}
            className="flex h-full flex-1 flex-col items-center justify-end gap-2"
          >
            <span className="text-xs font-medium text-[var(--heading)]">
              {month.count}
            </span>
            <div
              className="rental-bar-grow w-full max-w-10 rounded-t-lg bg-[var(--primary)]/80 transition-all duration-300 hover:bg-[var(--hover)]"
              style={{
                height: `${Math.max(6, (month.count / maxCount) * 100)}%`,
                animationDelay: `${index * 120}ms`,
              }}
              title={`${month.label}: ${month.count} rentals`}
            />
            <span className="text-xs text-[var(--text-secondary)]">
              {month.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
