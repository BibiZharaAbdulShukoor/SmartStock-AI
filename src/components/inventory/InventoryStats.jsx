import {
  Coins,
  Shirt,
  AlertTriangle,
  PackageX,
  ArrowUpRight,
} from "lucide-react";

// Format inventory values as USD currency.
function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);
}

// Inventory Statistics Component.
function InventoryStats({ summary = {} }) {
  // Original inventory calculations - unchanged.
  const stats = [
    {
      title: "Total Stock Value",
      value: formatCurrency(summary.totalStockValue),
      description: "Total value of available stock",
      icon: Coins,
    },
    {
      title: "Total Items",
      value: Number(summary.totalItems || 0).toLocaleString("en-US"),
      description: "Total available dress units",
      icon: Shirt,
    },
    {
      title: "Low Stock Items",
      value: Number(summary.lowStockItems || 0).toLocaleString("en-US"),
      description: "Dresses needing attention",
      icon: AlertTriangle,
    },
    {
      title: "Out of Stock",
      value: Number(summary.outOfStock || 0).toLocaleString("en-US"),
      description: "Dresses with zero quantity",
      icon: PackageX,
    },
  ];

  return (
    <section
      aria-label="Inventory statistics"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      <style>
        {`
          @keyframes inventoryCardEnter {
            from {
              opacity: 0;
              transform: translateY(16px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes inventoryWaveMove {
            0%, 100% {
              transform: translateX(0);
            }
            50% {
              transform: translateX(-15px);
            }
          }

          @keyframes inventoryIconFloat {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-3px);
            }
          }

          .inventory-stat-card {
            animation: inventoryCardEnter 650ms ease both;
            transition:
              transform 350ms ease,
              box-shadow 350ms ease,
              border-color 350ms ease;
          }

          .inventory-stat-card:hover {
            transform: translateY(-5px);
            border-color: var(--primary);
            box-shadow: 0 12px 28px color-mix(in srgb, var(--primary) 16%, transparent);
          }

          .inventory-stat-card:hover .inventory-stat-icon {
            animation: inventoryIconFloat 1.5s ease-in-out infinite;
          }

          .inventory-wave-one {
            animation: inventoryWaveMove 5s ease-in-out infinite;
          }

          .inventory-wave-two {
            animation: inventoryWaveMove 7s ease-in-out infinite reverse;
          }

          @media (prefers-reduced-motion: reduce) {
            .inventory-stat-card,
            .inventory-stat-icon,
            .inventory-wave-one,
            .inventory-wave-two {
              animation: none !important;
              transition: none !important;
            }
          }
        `}
      </style>

      {stats.map((stat, index) => {
        const Icon = stat.icon;

        return (
          <article
            key={stat.title}
            className="
              inventory-stat-card
              relative
              flex
              h-[155px]
              min-w-0
              flex-col
              overflow-hidden
              rounded-2xl
              border
              p-4
            "
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border)",
              boxShadow: "var(--shadow)",
              animationDelay: `${index * 100}ms`,
            }}
          >
            {/* Background Glow */}
            <div
              className="
                pointer-events-none
                absolute
                -right-8
                -top-10
                h-28
                w-28
                rounded-full
                blur-2xl
              "
              style={{
                backgroundColor: "var(--primary)",
                opacity: 0.08,
              }}
            />

            {/* Icon */}
            <div
              className="
                inventory-stat-icon
                relative
                z-10
                flex
                h-11
                w-11
                shrink-0
                items-center
                justify-center
                rounded-xl
              "
              style={{
                backgroundColor: "var(--light-beige)",
                color: "var(--primary)",
              }}
            >
              <Icon size={24} strokeWidth={1.8} />
            </div>

            {/* Statistic Information */}
            <div className="relative z-10 mt-3 min-w-0">
              <p
                className="truncate text-xs font-medium"
                style={{ color: "var(--text-secondary)" }}
              >
                {stat.title}
              </p>

              <h3
                className="mt-1.5 break-words text-[25px] font-bold leading-none tracking-tight"
                style={{ color: "var(--heading)" }}
              >
                {stat.value}
              </h3>

              <p
                className="mt-1.5 truncate text-[10px] font-medium"
                style={{ color: "var(--primary)" }}
              >
                {stat.description}
              </p>
            </div>

            {/* Decorative Animated Waves */}
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[52px] overflow-hidden">
              <svg
                viewBox="0 0 300 65"
                preserveAspectRatio="none"
                className="absolute bottom-0 h-full w-[115%]"
                fill="none"
              >
                <path
                  className="inventory-wave-one"
                  d="M0 43 C45 25 65 55 110 38 C155 20 180 50 220 31 C255 15 275 24 300 8 V65 H0 Z"
                  fill="var(--primary)"
                  opacity="0.09"
                />

                <path
                  className="inventory-wave-two"
                  d="M0 52 C40 38 70 60 115 45 C160 30 190 52 230 39 C265 28 280 34 300 22 V65 H0 Z"
                  fill="var(--primary)"
                  opacity="0.13"
                />

                <path
                  className="inventory-wave-one"
                  d="M0 60 C50 48 75 62 120 53 C165 43 190 58 235 48 C265 42 285 48 300 40 V65 H0 Z"
                  fill="var(--primary)"
                  opacity="0.18"
                />
              </svg>
            </div>

            {/* Hover Arrow */}
            <ArrowUpRight
              size={17}
              className="
                pointer-events-none
                absolute
                right-3
                top-3
                opacity-40
                transition-all
                duration-300
                group-hover:-translate-y-0.5
              "
              style={{ color: "var(--primary)" }}
            />
          </article>
        );
      })}
    </section>
  );
}

export default InventoryStats;
