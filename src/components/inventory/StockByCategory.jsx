
import { useMemo } from "react";
import { PieChart, Package, Tags } from "lucide-react";

// --------------------------------------------------
// 1. CATEGORY COLORS
// --------------------------------------------------

const CATEGORY_COLORS = [
  "#5F6F5C",
  "#3F5345",
  "#A5B69D",
  "#7D8D78",
  "#D9DDD2",
  "#667568",
  "#A5AEA4",
];

// --------------------------------------------------
// 2. STOCK BY CATEGORY COMPONENT
// --------------------------------------------------

function StockByCategory({ dresses = [], onSelectCategory, selectedCategory = "all" }) {

  // Calculate the total quantity of dresses in each category.
  const categoryData = useMemo(() => {

    const categories = {};

    dresses.forEach((dress) => {

      const category = dress.category || "Uncategorized";

      const quantity = Math.max(
        0,
        Number(dress.quantity) || 0
      );

      categories[category] =
        (categories[category] || 0) + quantity;

    });

    return Object.entries(categories)
      .map(([name, quantity]) => ({
        name,
        quantity,
      }))
      .sort((a, b) => b.quantity - a.quantity);

  }, [dresses]);

  // Calculate total inventory quantity.
  const totalQuantity = categoryData.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Calculate category percentages and chart segments.
  const chartData = useMemo(() => {

    let currentPercentage = 0;

    return categoryData.map((item, index) => {

      const percentage =
        totalQuantity > 0
          ? (item.quantity / totalQuantity) * 100
          : 0;

      const start = currentPercentage;

      currentPercentage += percentage;

      return {
        ...item,
        percentage,
        color: CATEGORY_COLORS[index % CATEGORY_COLORS.length],
        gradientPart: `${CATEGORY_COLORS[index % CATEGORY_COLORS.length]} ${start}% ${currentPercentage}%`,
      };

    });

  }, [categoryData, totalQuantity]);

  const gradient = chartData
    .map((item) => item.gradientPart)
    .join(", ");

  // --------------------------------------------------
  // 3. COMPONENT UI
  // --------------------------------------------------

  return (

    <section className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow)] transition-all duration-300 sm:p-6">

      {/* Decorative background circle */}
      <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#5F6F5C]/5 blur-2xl" />

      {/* Header */}
      <div className="relative mb-7 flex items-start justify-between gap-3">

        <div>

          <div className="flex items-center gap-2">

            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#5F6F5C]/10 text-[#5F6F5C]">
              <Tags size={18} />
            </div>

            <h2 className="text-lg font-bold text-[var(--heading)]">
              Stock by Category
            </h2>

          </div>

          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Inventory distribution across categories
          </p>

        </div>

        <span className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)]">
          Categories
        </span>

      </div>

      {/* Chart Content */}
      {chartData.length > 0 ? (

        <div className="relative flex flex-col items-center gap-8 lg:flex-row lg:items-center">

          {/* Donut Chart */}
          <div className="relative flex shrink-0 items-center justify-center">

            {/* Outer decorative ring */}
            <div className="absolute h-[220px] w-[220px] rounded-full border border-[var(--border)]" />

            {/* Main donut */}
            <div
              className="relative flex h-[200px] w-[200px] items-center justify-center rounded-full shadow-lg"
              style={{
                background:
                  totalQuantity > 0
                    ? `conic-gradient(${gradient})`
                    : "var(--border)",
              }}
            >

              {/* Inner circle */}
              <div className="flex h-[140px] w-[140px] flex-col items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] shadow-inner">

                <span className="mb-1 text-xs font-medium text-[var(--text-secondary)]">
                  Total Pieces
                </span>

                <span className="text-3xl font-bold tracking-tight text-[var(--heading)]">
                  {totalQuantity.toLocaleString()}
                </span>

                <div className="mt-2 h-1 w-10 rounded-full bg-[#5F6F5C]" />

              </div>

            </div>

          </div>

          {/* Category Details */}
          <div className="w-full min-w-0 flex-1">

            <div className="mb-4 flex items-center justify-between">

              <h3 className="text-sm font-semibold text-[var(--heading)]">
                Category Breakdown
              </h3>

              <span className="text-xs text-[var(--text-secondary)]">
                {chartData.length} categories
              </span>

            </div>

            <div className="space-y-4">

              {chartData.map((item) => {

                const percentage = item.percentage.toFixed(1);

                return (

                  <div key={item.name} className="space-y-2">

                    {/* Category name and values */}
                    <div className="flex items-center justify-between gap-3">

                      <button
                        type="button"
                        onClick={() => onSelectCategory?.(item.name)}
                        aria-pressed={selectedCategory === item.name}
                        className={`flex min-w-0 items-center gap-2.5 rounded-lg px-2 py-1 text-left transition ${
                          selectedCategory === item.name
                            ? "bg-[#5F6F5C]/10"
                            : "hover:bg-[var(--background)]"
                        }`}
                      >

                        <span
                          className="h-3 w-3 shrink-0 rounded-full shadow-sm"
                          style={{
                            backgroundColor: item.color,
                          }}
                        />

                        <span className="truncate text-sm font-medium text-[var(--heading)]">
                          {item.name}
                        </span>

                      </button>

                      <div className="flex shrink-0 items-center gap-2">

                        <span className="text-sm font-bold tabular-nums text-[var(--heading)]">
                          {item.quantity.toLocaleString()}
                        </span>

                        <span className="min-w-[48px] text-right text-xs font-medium tabular-nums text-[var(--text-secondary)]">
                          {percentage}%
                        </span>

                      </div>

                    </div>

                    {/* Category progress bar */}
                    <div className="h-2 overflow-hidden rounded-full bg-[var(--background)]">

                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{
                          width: `${item.percentage}%`,
                          backgroundColor: item.color,
                        }}
                      />

                    </div>

                  </div>

                );

              })}

            </div>

            {/* Bottom summary */}
            <div className="mt-6 flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--background)] p-3">

              <div className="flex items-center gap-2">

                <Package size={17} className="text-[#5F6F5C]" />

                <span className="text-xs font-medium text-[var(--text-secondary)]">
                  Total Categories
                </span>

              </div>

              <span className="text-sm font-bold text-[var(--heading)]">
                {chartData.length}
              </span>

            </div>

          </div>

        </div>

      ) : (

        /* Empty State */
        <div className="flex min-h-[250px] flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border)] bg-[var(--background)] px-4 text-center">

          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#5F6F5C]/10">

            <PieChart size={30} className="text-[#5F6F5C]" />

          </div>

          <h3 className="font-semibold text-[var(--heading)]">
            No Category Data Yet
          </h3>

          <p className="mt-2 max-w-xs text-sm leading-6 text-[var(--text-secondary)]">
            Add dresses with categories to see your inventory distribution here.
          </p>

        </div>

      )}

    </section>

  );

}

export default StockByCategory;



