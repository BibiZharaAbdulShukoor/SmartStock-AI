import CategoryHeader from "../../components/categories/CategoryHeader";
import CategorySummary from "../../components/categories/CategorySummary";
import CategoryOverview from "../../components/categories/CategoryOverview";
import PopularCategories from "../../components/categories/PopularCategories";

export default function CategoriesPage() {
  return (
    <main className="min-h-screen p-4 text-[var(--heading)] sm:p-6 lg:p-8">
      <div className="mx-auto max-w-[1600px] space-y-5">
        {/* Header */}
        <CategoryHeader />

        {/* Summary Cards */}
        <CategorySummary />

        {/* Chart and Popular Categories */}
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.55fr_1fr]">
          <CategoryOverview />
          <PopularCategories />
        </div>
      </div>
    </main>
  );
}
