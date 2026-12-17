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
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {summary.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm transition-colors duration-300"
          >
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[var(--light-beige)] text-[var(--primary)]">
              <Icon size={31} strokeWidth={1.7} />
            </div>

            <div className="min-w-0">
              <p className="text-sm text-[var(--text-secondary)]">
                {item.title}
              </p>

              <h2 className="mt-1 truncate font-serif text-2xl font-bold text-[var(--heading)]">
                {item.value}
              </h2>

              <p className="mt-1 text-xs font-semibold text-[var(--text-secondary)]">
                {item.subtitle}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
