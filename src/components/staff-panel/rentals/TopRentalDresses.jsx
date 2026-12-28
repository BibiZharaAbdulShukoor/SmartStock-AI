import { Crown } from "lucide-react";

export default function TopRentalDresses({ rentals = [] }) {
  const counts = rentals.reduce((result, rental) => {
    const name = rental.dressName || rental.dress?.name || "Unknown Dress";
    result[name] = (result[name] || 0) + 1;
    return result;
  }, {});

  const topDresses = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  const maxCount = Math.max(1, ...topDresses.map((item) => item[1]));

  return (
    <section className="top-rental-dresses-enter rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <style>{`
        @keyframes topDressesEnter {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes topDressBarGrow {
          from {
            transform: scaleX(0);
          }
          to {
            transform: scaleX(1);
          }
        }

        .top-rental-dresses-enter {
          animation: topDressesEnter 0.55s ease-out both;
        }

        .top-dress-bar {
          transform-origin: left;
          animation: topDressBarGrow 0.8s ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .top-rental-dresses-enter,
          .top-dress-bar {
            animation: none !important;
          }
        }
      `}</style>

      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-xl bg-[var(--light-beige)] p-2 text-[var(--primary)]">
          <Crown size={20} />
        </div>
        <div>
          <h2 className="font-semibold text-[var(--heading)]">
            Top Rental Dresses
          </h2>
          <p className="text-xs text-[var(--text-secondary)]">
            Most frequently rented
          </p>
        </div>
      </div>

      {topDresses.length === 0 ? (
        <p className="py-8 text-center text-sm text-[var(--text-secondary)]">
          No rental data available yet.
        </p>
      ) : (
        <div className="space-y-5">
          {topDresses.map(([name, count], index) => (
            <div
              key={name}
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <div className="mb-2 flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[var(--light-beige)] text-xs font-semibold text-[var(--primary)]">
                    {index + 1}
                  </span>
                  <span className="truncate text-sm font-medium text-[var(--heading)]">
                    {name}
                  </span>
                </div>
                <span className="shrink-0 text-xs text-[var(--text-secondary)]">
                  {count} rentals
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-[var(--background)]">
                <div
                  className="top-dress-bar h-full rounded-full bg-[var(--primary)]"
                  style={{
                    width: `${(count / maxCount) * 100}%`,
                    animationDelay: `${index * 150}ms`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
