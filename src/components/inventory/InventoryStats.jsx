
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
  // Keep the original inventory calculations.
  const stats = [
    {
      title: "Total Stock Value",
      value: formatCurrency(summary.totalStockValue),
      description: "Total value of available stock",
      icon: Coins,
      accent: "#5F6F5C",
      iconBackground: "rgba(95, 111, 92, 0.13)",
    },
    {
      title: "Total Items",
      value: Number(summary.totalItems || 0).toLocaleString("en-US"),
      description: "Total available dress units",
      icon: Shirt,
      accent: "#3F5345",
      iconBackground: "rgba(63, 83, 69, 0.12)",
    },
    {
      title: "Low Stock Items",
      value: Number(summary.lowStockItems || 0).toLocaleString("en-US"),
      description: "Dresses needing attention",
      icon: AlertTriangle,
      accent: "#A5B69D",
      iconBackground: "rgba(165, 182, 157, 0.18)",
    },
    {
      title: "Out of Stock",
      value: Number(summary.outOfStock || 0).toLocaleString("en-US"),
      description: "Dresses with zero quantity",
      icon: PackageX,
      accent: "#5F6F5C",
      iconBackground: "rgba(95, 111, 92, 0.13)",
    },
  ];

  return (
    <section
      aria-label="Inventory statistics"
      className="
        grid
        grid-cols-1
        gap-5
        sm:grid-cols-2
        xl:grid-cols-4
      "
    >
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <article
            key={stat.title}
            className="
              group
              relative
              isolate
              overflow-hidden
              rounded-2xl
              border
              border-[var(--border)]
              bg-[var(--surface)]
              p-5
              shadow-sm
              transition-all
              duration-300
              hover:-translate-y-1
              hover:shadow-md
            "
          >
            {/* Decorative background circle */}
            <div
              className="
                pointer-events-none
                absolute
                -right-8
                -top-10
                h-32
                w-32
                rounded-full
                opacity-[0.05]
                transition-transform
                duration-500
                group-hover:scale-150
              "
              style={{ backgroundColor: stat.accent }}
            />

            {/* Top row */}
            <div className="relative flex items-start justify-between">
              <div className="min-w-0">
                <p
                  className="
                    text-sm
                    font-medium
                    tracking-wide
                    text-[var(--text-secondary)]
                  "
                >
                  {stat.title}
                </p>

                {/* Main statistic value */}
                <h3
                  className="
                    mt-3
                    break-words
                    text-3xl
                    font-bold
                    tracking-tight
                    text-[var(--heading)]
                    sm:text-[2rem]
                  "
                >
                  {stat.value}
                </h3>
              </div>

              {/* Statistic icon */}
              <div
                className="
                  flex
                  h-12
                  w-12
                  shrink-0
                  items-center
                  justify-center
                  rounded-2xl
                  transition-all
                  duration-300
                  group-hover:rotate-6
                  group-hover:scale-110
                "
                style={{
                  color: stat.accent,
                  backgroundColor: stat.iconBackground,
                }}
              >
                <Icon size={23} strokeWidth={1.7} />
              </div>
            </div>

            {/* Bottom row */}
            <div
              className="
                relative
                mt-5
                flex
                items-center
                justify-between
                border-t
                border-[var(--border)]
                pt-3
              "
            >
              <p
                className="
                  text-xs
                  font-medium
                  text-[var(--text-secondary)]
                "
              >
                {stat.description}
              </p>

              <ArrowUpRight
                size={16}
                className="
                  shrink-0
                  opacity-70
                  transition-all
                  duration-300
                  group-hover:-translate-y-0.5
                  group-hover:translate-x-0.5
                  group-hover:opacity-100
                "
                style={{ color: stat.accent }}
              />
            </div>

            {/* Bottom accent */}
            <div
              className="
                absolute
                bottom-0
                left-5
                h-[2px]
                w-0
                rounded-full
                transition-all
                duration-500
                group-hover:w-16
              "
              style={{ backgroundColor: stat.accent }}
            />
          </article>
        );
      })}
    </section>
  );
}

export default InventoryStats;


