import { useEffect, useState } from "react";
import { Star, ArrowRight, Shirt } from "lucide-react";
import { Link } from "react-router-dom";

import categoriesData from "../../data/categoriesData";

const CATEGORIES_KEY = "smartstock_categories";

// =====================================
// GET CATEGORIES FROM LOCAL STORAGE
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
    console.error("Error loading popular categories:", error);
    return categoriesData;
  }
}

// =====================================
// POPULAR CATEGORIES
// =====================================

export default function PopularCategories() {
  const [categories, setCategories] = useState(getCategories);

  // Update categories when local storage changes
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
  // CALCULATE POPULAR CATEGORIES
  // =====================================

  const totalDresses = categories.reduce(
    (total, category) =>
      total + Math.max(0, Number(category.totalDresses) || 0),
    0,
  );

  const popularCategories = [...categories]
    .filter((category) => category.status !== "Inactive")
    .sort(
      (a, b) => (Number(b.totalDresses) || 0) - (Number(a.totalDresses) || 0),
    )
    .slice(0, 3)
    .map((category) => {
      const dressCount = Math.max(0, Number(category.totalDresses) || 0);

      const percentage =
        totalDresses > 0 ? Math.round((dressCount / totalDresses) * 100) : 0;

      return {
        ...category,
        dressCount,
        percentage,
      };
    });

  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm transition-colors duration-300">
      {/* HEADER */}
      <div className="mb-5 flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 font-serif text-lg font-semibold text-[var(--heading)]">
          <Star className="fill-[var(--primary)] text-[var(--primary)]" />
          Popular Categories
        </h2>

        <Link
          to="/admin/categories/list"
          className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[var(--primary)] transition hover:text-[var(--primary-hover)] sm:text-sm"
        >
          View All
          <ArrowRight size={16} />
        </Link>
      </div>

      <div className="flex gap-4">
        {/* CATEGORY ICON */}
        <div className="hidden h-[220px] w-[42%] items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--light-beige)] sm:flex">
          <Shirt
            size={90}
            strokeWidth={1.2}
            className="text-[var(--primary)]"
          />
        </div>

        {/* POPULAR CATEGORY LIST */}
        <div className="flex flex-1 flex-col justify-center gap-5">
          {popularCategories.length > 0 ? (
            popularCategories.map((item) => (
              <div key={item.id}>
                <div className="flex items-center justify-between gap-2">
                  <p className="flex items-center gap-2 text-sm font-semibold text-[var(--heading)]">
                    <Shirt
                      size={16}
                      className="shrink-0 text-[var(--primary)]"
                    />
                    {item.name}
                  </p>

                  <span className="text-sm font-medium text-[var(--text-secondary)]">
                    {item.percentage}%
                  </span>
                </div>

                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  {item.dressCount} dresses in inventory
                </p>

                <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[var(--light-beige)]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--champagne)] transition-all duration-500"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <Shirt size={35} className="mb-2 text-[var(--text-secondary)]" />

              <p className="text-sm font-medium text-[var(--heading)]">
                No Categories Available
              </p>

              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Add categories to see popular categories here.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
