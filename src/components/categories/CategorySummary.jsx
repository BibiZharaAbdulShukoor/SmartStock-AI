import { useEffect, useMemo, useState } from "react";
import { Shirt, Users, Star, ChartNoAxesColumnIncreasing } from "lucide-react";

import categoriesData from "../../data/categoriesData";

const CATEGORIES_KEY = "smartstock_categories";

// =====================================
// GET CATEGORIES
// =====================================

function getCategories() {
  try {
    const saved = localStorage.getItem(CATEGORIES_KEY);

    if (saved !== null) {
      const parsed = JSON.parse(saved);

      if (Array.isArray(parsed)) {
        return parsed;
      }
    }

    return categoriesData;
  } catch (error) {
    console.error("Error loading categories:", error);
    return categoriesData;
  }
}

// =====================================
// FORMAT NUMBER
// =====================================

const formatNumber = (value) => new Intl.NumberFormat("en-US").format(value);

// =====================================
// FORMAT CURRENCY
// =====================================

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);

// =====================================
// CATEGORY SUMMARY
// =====================================

export default function CategorySummary() {
  const [categories, setCategories] = useState(getCategories);

  // =====================================
  // UPDATE DATA
  // =====================================

  useEffect(() => {
    const updateCategories = () => {
      setCategories(getCategories());
    };

    window.addEventListener("storage", updateCategories);
    window.addEventListener("focus", updateCategories);

    return () => {
      window.removeEventListener("storage", updateCategories);
      window.removeEventListener("focus", updateCategories);
    };
  }, []);

  // =====================================
  // CALCULATE SUMMARY
  // =====================================

  const summary = useMemo(() => {
    const totalCategories = categories.length;

    const totalDresses = categories.reduce(
      (total, category) =>
        total + Math.max(0, Number(category.totalDresses) || 0),
      0,
    );

    const totalValue = categories.reduce(
      (total, category) =>
        total + Math.max(0, Number(category.totalValue) || 0),
      0,
    );

    const popularCategory = [...categories].sort(
      (a, b) => (Number(b.totalDresses) || 0) - (Number(a.totalDresses) || 0),
    )[0];

    return [
      {
        title: "Total Categories",
        value: formatNumber(totalCategories),
        subtitle: "Registered categories",
        icon: Shirt,
      },
      {
        title: "Total Dresses",
        value: formatNumber(totalDresses),
        subtitle: "Total dresses in inventory",
        icon: Users,
      },
      {
        title: "Popular Category",
        value:
          popularCategory && totalDresses > 0
            ? popularCategory.name
            : "No Data",
        subtitle:
          popularCategory && totalDresses > 0
            ? `${formatNumber(Number(popularCategory.totalDresses) || 0)} dresses`
            : "No dresses available",
        icon: Star,
      },
      {
        title: "Total Value",
        value: formatCurrency(totalValue),
        subtitle: "Total category inventory value",
        icon: ChartNoAxesColumnIncreasing,
      },
    ];
  }, [categories]);

  // =====================================
  // UI
  // =====================================

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <style>
        {`
          @keyframes categoryCardEnter {
            from {
              opacity: 0;
              transform: translateY(16px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes categoryWaveMove {
            0%, 100% {
              transform: translateX(0);
            }
            50% {
              transform: translateX(-15px);
            }
          }

          @keyframes categoryIconFloat {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-3px);
            }
          }

          .category-summary-card {
            animation: categoryCardEnter 650ms ease both;
            transition:
              transform 350ms ease,
              box-shadow 350ms ease,
              border-color 350ms ease;
          }

          .category-summary-card:hover {
            transform: translateY(-5px);
            border-color: var(--primary);
            box-shadow: 0 12px 28px color-mix(in srgb, var(--primary) 16%, transparent);
          }

          .category-summary-card:hover .category-summary-icon {
            animation: categoryIconFloat 1.5s ease-in-out infinite;
          }

          .category-wave-one {
            animation: categoryWaveMove 5s ease-in-out infinite;
          }

          .category-wave-two {
            animation: categoryWaveMove 7s ease-in-out infinite reverse;
          }

          @media (prefers-reduced-motion: reduce) {
            .category-summary-card,
            .category-summary-icon,
            .category-wave-one,
            .category-wave-two {
              animation: none !important;
              transition: none !important;
            }
          }
        `}
      </style>

      {summary.map((item, index) => {
        const Icon = item.icon;

        return (
          <article
            key={item.title}
            className="
              category-summary-card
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
              className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full blur-2xl"
              style={{
                backgroundColor: "var(--primary)",
                opacity: 0.08,
              }}
            />

            {/* Icon */}
            <div
              className="
                category-summary-icon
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

            {/* Category Information */}
            <div className="relative z-10 mt-3 min-w-0">
              <p
                className="truncate text-xs font-medium"
                style={{ color: "var(--text-secondary)" }}
              >
                {item.title}
              </p>

              <h2
                className="mt-1.5 truncate text-[25px] font-bold leading-none tracking-tight"
                style={{ color: "var(--heading)" }}
              >
                {item.value}
              </h2>

              <p
                className="mt-1.5 truncate text-[10px] font-medium"
                style={{ color: "var(--primary)" }}
              >
                {item.subtitle}
              </p>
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
                  className="category-wave-one"
                  d="M0 43 C45 25 65 55 110 38 C155 20 180 50 220 31 C255 15 275 24 300 8 V65 H0 Z"
                  fill="var(--primary)"
                  opacity="0.09"
                />

                <path
                  className="category-wave-two"
                  d="M0 52 C40 38 70 60 115 45 C160 30 190 52 230 39 C265 28 280 34 300 22 V65 H0 Z"
                  fill="var(--primary)"
                  opacity="0.13"
                />

                <path
                  className="category-wave-one"
                  d="M0 60 C50 48 75 62 120 53 C165 43 190 58 235 48 C265 42 285 48 300 40 V65 H0 Z"
                  fill="var(--primary)"
                  opacity="0.18"
                />
              </svg>
            </div>
          </article>
        );
      })}
    </section>
  );
}
