import { AlertTriangle, Archive, PackageCheck, Shirt } from "lucide-react";

const cards = [
  {
    key: "total",
    label: "Total Dresses",
    icon: Shirt,
  },
  {
    key: "inStock",
    label: "In Stock",
    icon: PackageCheck,
  },
  {
    key: "lowStock",
    label: "Low Stock",
    icon: AlertTriangle,
  },
  {
    key: "outOfStock",
    label: "Out of Stock",
    icon: Archive,
  },
];

export default function DressSummaryCards({ dresses }) {
  // Original Statistics Logic - Unchanged
  const stats = {
    total: dresses.length,
    inStock: dresses.filter((d) => Number(d.quantity) > 5).length,
    lowStock: dresses.filter(
      (d) => Number(d.quantity) > 0 && Number(d.quantity) <= 5,
    ).length,
    outOfStock: dresses.filter((d) => Number(d.quantity) <= 0).length,
  };

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <style>
        {`
          @keyframes dressCardEnter {
            from {
              opacity: 0;
              transform: translateY(16px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes dressWaveMove {
            0%, 100% {
              transform: translateX(0);
            }
            50% {
              transform: translateX(-15px);
            }
          }

          @keyframes dressIconFloat {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-3px);
            }
          }

          .dress-summary-card {
            animation: dressCardEnter 650ms ease both;
            transition:
              transform 350ms ease,
              box-shadow 350ms ease,
              border-color 350ms ease;
          }

          .dress-summary-card:hover {
            transform: translateY(-5px);
            border-color: var(--primary);
            box-shadow: 0 12px 28px color-mix(in srgb, var(--primary) 16%, transparent);
          }

          .dress-summary-card:hover .dress-summary-icon {
            animation: dressIconFloat 1.5s ease-in-out infinite;
          }

          .dress-wave-one {
            animation: dressWaveMove 5s ease-in-out infinite;
          }

          .dress-wave-two {
            animation: dressWaveMove 7s ease-in-out infinite reverse;
          }

          @media (prefers-reduced-motion: reduce) {
            .dress-summary-card,
            .dress-summary-icon,
            .dress-wave-one,
            .dress-wave-two {
              animation: none !important;
              transition: none !important;
            }
          }
        `}
      </style>

      {cards.map(({ key, label, icon: Icon }, index) => (
        <article
          key={key}
          className="dress-summary-card relative flex h-[155px] min-w-0 flex-col overflow-hidden rounded-2xl border p-4"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--border)",
            boxShadow: "var(--shadow)",
            animationDelay: `${index * 100}ms`,
          }}
        >
          {/* Background Glow */}
          <div
            className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full blur-2xl"
            style={{
              backgroundColor: "var(--primary)",
              opacity: 0.08,
            }}
          />

          {/* Icon */}
          <div
            className="dress-summary-icon relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
            style={{
              backgroundColor: "var(--light-beige)",
              color: "var(--primary)",
            }}
          >
            <Icon size={24} strokeWidth={1.8} />
          </div>

          {/* Card Information */}
          <div className="relative z-10 mt-3 min-w-0">
            <p
              className="truncate text-xs font-medium"
              style={{ color: "var(--text-secondary)" }}
            >
              {label}
            </p>

            <h3
              className="mt-1.5 text-[27px] font-bold leading-none tracking-tight"
              style={{ color: "var(--heading)" }}
            >
              {stats[key].toLocaleString()}
            </h3>
          </div>

          {/* Animated Waves */}
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[52px] overflow-hidden">
            <svg
              viewBox="0 0 300 65"
              preserveAspectRatio="none"
              className="absolute bottom-0 h-full w-[115%]"
              fill="none"
            >
              <path
                className="dress-wave-one"
                d="M0 43 C45 25 65 55 110 38 C155 20 180 50 220 31 C255 15 275 24 300 8 V65 H0 Z"
                fill="var(--primary)"
                opacity="0.09"
              />

              <path
                className="dress-wave-two"
                d="M0 52 C40 38 70 60 115 45 C160 30 190 52 230 39 C265 28 280 34 300 22 V65 H0 Z"
                fill="var(--primary)"
                opacity="0.13"
              />

              <path
                className="dress-wave-one"
                d="M0 60 C50 48 75 62 120 53 C165 43 190 58 235 48 C265 42 285 48 300 40 V65 H0 Z"
                fill="var(--primary)"
                opacity="0.18"
              />
            </svg>
          </div>
        </article>
      ))}
    </section>
  );
}
