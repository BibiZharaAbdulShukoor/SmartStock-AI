import { useMemo, useState } from "react";

import CategoryHeader from "../../components/categories/CategoryHeader";
import CategorySummary from "../../components/categories/CategorySummary";
import CategoryOverview from "../../components/categories/CategoryOverview";
import PopularCategories from "../../components/categories/PopularCategories";
import CategoryFilters from "../../components/categories/CategoryFilters";
import CategoriesTable from "../../components/categories/CategoriesTable";
import CategoryFormModal from "../../components/categories/CategoryFormModal";
import DeleteCategoryModal from "../../components/categories/DeleteCategoryModal";
import CategoryPagination from "../../components/categories/CategoryPagination";

import categoriesData from "../../data/categoriesData";

export default function CategoriesPage() {
  const [categories] = useState(categoriesData);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [sort, setSort] = useState("asc");

  const [selected, setSelected] = useState([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const [formOpen, setFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filteredCategories = useMemo(() => {
    let result = categories.filter((category) => {
      const matchesSearch =
        category.name.toLowerCase().includes(search.toLowerCase()) ||
        category.description.toLowerCase().includes(search.toLowerCase());

      const matchesStatus = status === "All" || category.status === status;

      return matchesSearch && matchesStatus;
    });

    if (sort === "asc") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === "desc") {
      result.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sort === "high") {
      result.sort((a, b) => b.totalDresses - a.totalDresses);
    } else if (sort === "low") {
      result.sort((a, b) => a.totalDresses - b.totalDresses);
    }

    return result;
  }, [categories, search, status, sort]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCategories.length / pageSize),
  );

  const visibleCategories = filteredCategories.slice(
    (page - 1) * pageSize,
    page * pageSize,
  );

  const openAddModal = () => {
    setEditingCategory(null);
    setFormOpen(true);
  };

  const openEditModal = (category) => {
    setEditingCategory(category);
    setFormOpen(true);
  };

  const handleView = (category) => {
    window.alert(
      `${category.name}\n${category.description}\nTotal Dresses: ${category.totalDresses}`,
    );
  };

  return (
    <main className="min-h-screen  p-4 text-[var(--heading)] sm:p-6 lg:p-8">
      <div className="mx-auto max-w-[1600px] space-y-5">
        {/* Header */}
        <CategoryHeader onAdd={openAddModal} />

        {/* Summary Cards */}
        <CategorySummary />

        {/* Chart and Popular Categories */}
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.55fr_1fr]">
          <CategoryOverview />

          <PopularCategories />
        </div>

        {/* Categories List */}
        <section className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
          <div className="flex flex-col justify-between gap-4 p-4 lg:flex-row lg:items-center">
            <h2 className="font-serif text-xl font-semibold text-[var(--heading)]">
              Categories List
            </h2>

            <div className="w-full lg:max-w-[650px]">
              <CategoryFilters
                search={search}
                setSearch={(value) => {
                  setSearch(value);
                  setPage(1);
                }}
                status={status}
                setStatus={(value) => {
                  setStatus(value);
                  setPage(1);
                }}
                sort={sort}
                setSort={setSort}
              />
            </div>
          </div>

          {/* Bulk Selection Information */}
          {selected.length > 0 && (
            <div className="mx-4 mb-3 rounded-lg border border-[var(--soft-gold)] bg-[var(--light-beige)] p-3 text-sm text-[var(--primary)]">
              {selected.length} categories selected.
              <span className="ml-2">
                Bulk actions will be connected in the functionality phase.
              </span>
            </div>
          )}

          {/* Table */}
          <CategoriesTable
            categories={visibleCategories}
            selected={selected}
            setSelected={setSelected}
            onView={handleView}
            onEdit={openEditModal}
            onDelete={setDeleteTarget}
          />

          {/* Pagination */}
          <CategoryPagination
            page={page}
            setPage={setPage}
            totalPages={totalPages}
            pageSize={pageSize}
            setPageSize={setPageSize}
            totalItems={filteredCategories.length}
          />
        </section>
      </div>

      {/* Add / Edit Modal */}
      <CategoryFormModal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        category={editingCategory}
      />

      {/* Delete Confirmation */}
      <DeleteCategoryModal
        category={deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => setDeleteTarget(null)}
      />
    </main>
  );
}
