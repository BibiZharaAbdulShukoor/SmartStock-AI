import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle, Ban, Trash2, X, ArrowLeft } from "lucide-react";

import useNotifications from "../../hooks/useNotifications";

import CategoryHeader from "../../components/categories/CategoryHeader";
import CategoryFilters from "../../components/categories/CategoryFilters";
import CategoriesTable from "../../components/categories/CategoriesTable";
import CategoryFormModal from "../../components/categories/CategoryFormModal";
import DeleteCategoryModal from "../../components/categories/DeleteCategoryModal";
import CategoryPagination from "../../components/categories/CategoryPagination";
import ViewCategoryModal from "../../components/categories/ViewCategoryModal";

import categoriesData from "../../data/categoriesData";

// =====================================
// LOCAL STORAGE
// =====================================

const CATEGORIES_KEY = "smartstock_categories";

function getSavedCategories() {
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

export default function CategoryListPage() {
  const { addNotification } = useNotifications();

  // =====================================
  // STATES
  // =====================================

  const [categories, setCategories] = useState(getSavedCategories);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [sort, setSort] = useState("asc");

  const [selected, setSelected] = useState([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const [formOpen, setFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [viewCategory, setViewCategory] = useState(null);

  // =====================================
  // SAVE CATEGORIES TO LOCAL STORAGE
  // =====================================
  useEffect(() => {
    try {
      localStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories));

      window.dispatchEvent(new Event("smartstock:data-updated"));
    } catch (error) {
      console.error("Error saving categories:", error);
    }
  }, [categories]);

  // =====================================
  // FILTER AND SORT CATEGORIES
  // =====================================

  const filteredCategories = useMemo(() => {
    let result = categories.filter((category) => {
      const name = category.name || "";
      const description = category.description || "";

      const matchesSearch =
        name.toLowerCase().includes(search.toLowerCase()) ||
        description.toLowerCase().includes(search.toLowerCase());

      const matchesStatus = status === "All" || category.status === status;

      return matchesSearch && matchesStatus;
    });

    if (sort === "asc") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === "desc") {
      result.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sort === "high") {
      result.sort(
        (a, b) => Number(b.totalDresses || 0) - Number(a.totalDresses || 0),
      );
    } else if (sort === "low") {
      result.sort(
        (a, b) => Number(a.totalDresses || 0) - Number(b.totalDresses || 0),
      );
    }

    return result;
  }, [categories, search, status, sort]);

  // =====================================
  // PAGINATION
  // =====================================

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCategories.length / pageSize),
  );

  const visibleCategories = filteredCategories.slice(
    (page - 1) * pageSize,
    page * pageSize,
  );

  // =====================================
  // OPEN ADD MODAL
  // =====================================

  const openAddModal = () => {
    setEditingCategory(null);
    setFormOpen(true);
  };

  // =====================================
  // OPEN EDIT MODAL
  // =====================================

  const openEditModal = (category) => {
    setEditingCategory(category);
    setFormOpen(true);
  };

  // =====================================
  // ADD OR UPDATE CATEGORY
  // =====================================

  const handleSaveCategory = (values) => {
    const now = new Date().toISOString();

    const categoryValues = {
      ...values,
      name: values.name.trim(),
      totalDresses: Number(values.totalDresses),
      totalValue: Number(values.totalValue),
    };

    if (
      !categoryValues.name ||
      !Number.isFinite(categoryValues.totalDresses) ||
      !Number.isFinite(categoryValues.totalValue) ||
      categoryValues.totalDresses < 0 ||
      categoryValues.totalValue < 0
    ) {
      return;
    }

    if (editingCategory) {
      setCategories((previous) =>
        previous.map((item) =>
          item.id === editingCategory.id
            ? {
                ...item,
                ...categoryValues,
                id: item.id,
                image: item.image || "",
              }
            : item,
        ),
      );

      addNotification({
        sourceId: `category-updated-${editingCategory.id}-${Date.now()}`,
        type: "inventory",
        priority: "info",
        title: "Category Updated",
        description: `${categoryValues.name} category has been updated successfully.`,
        createdAt: now,
        target: "/admin/categories/list",
        icon: "tags",
      });
    } else {
      const newCategory = {
        id: `category-${Date.now()}`,
        ...categoryValues,
        image: "",
      };

      setCategories((previous) => [newCategory, ...previous]);

      addNotification({
        sourceId: `category-added-${newCategory.id}`,
        type: "inventory",
        priority: "info",
        title: "New Category Added",
        description: `${newCategory.name} has been added to your categories.`,
        createdAt: now,
        target: "/admin/categories/list",
        icon: "tags",
      });
    }

    setFormOpen(false);
    setEditingCategory(null);
    setPage(1);
  };

  // =====================================
  // VIEW CATEGORY
  // =====================================

  const handleView = (category) => {
    setViewCategory(category);
  };

  // =====================================
  // DELETE SINGLE CATEGORY
  // =====================================

  const handleDeleteCategory = () => {
    if (!deleteTarget) return;

    const deletedCategory = deleteTarget;

    setCategories((previous) =>
      previous.filter((item) => item.id !== deletedCategory.id),
    );

    setSelected((previous) =>
      previous.filter((id) => id !== deletedCategory.id),
    );

    addNotification({
      sourceId: `category-deleted-${deletedCategory.id}-${Date.now()}`,
      type: "inventory",
      priority: "warning",
      title: "Category Deleted",
      description: `${deletedCategory.name} category has been deleted.`,
      createdAt: new Date().toISOString(),
      target: "/admin/categories/list",
      icon: "tags",
    });

    setDeleteTarget(null);
  };

  // =====================================
  // BULK ACTIVATE
  // =====================================

  const handleBulkActivate = () => {
    if (selected.length === 0) return;

    setCategories((previous) =>
      previous.map((category) =>
        selected.includes(category.id)
          ? { ...category, status: "Active" }
          : category,
      ),
    );

    addNotification({
      sourceId: `bulk-activate-${Date.now()}`,
      type: "inventory",
      priority: "info",
      title: "Categories Activated",
      description: `${selected.length} categories have been activated.`,
      createdAt: new Date().toISOString(),
      target: "/admin/categories/list",
      icon: "tags",
    });

    setSelected([]);
  };

  // =====================================
  // BULK DEACTIVATE
  // =====================================

  const handleBulkDeactivate = () => {
    if (selected.length === 0) return;

    setCategories((previous) =>
      previous.map((category) =>
        selected.includes(category.id)
          ? { ...category, status: "Inactive" }
          : category,
      ),
    );

    addNotification({
      sourceId: `bulk-deactivate-${Date.now()}`,
      type: "inventory",
      priority: "warning",
      title: "Categories Deactivated",
      description: `${selected.length} categories have been deactivated.`,
      createdAt: new Date().toISOString(),
      target: "/admin/categories/list",
      icon: "tags",
    });

    setSelected([]);
  };

  // =====================================
  // BULK DELETE
  // =====================================

  const handleBulkDelete = () => {
    if (selected.length === 0) return;

    const confirmed = window.confirm(
      `Are you sure you want to delete ${selected.length} selected categories?`,
    );

    if (!confirmed) return;

    const deletedCount = selected.length;

    setCategories((previous) =>
      previous.filter((category) => !selected.includes(category.id)),
    );

    setSelected([]);
    setPage(1);

    addNotification({
      sourceId: `bulk-delete-${Date.now()}`,
      type: "inventory",
      priority: "warning",
      title: "Categories Deleted",
      description: `${deletedCount} categories have been deleted.`,
      createdAt: new Date().toISOString(),
      target: "/admin/categories/list",
      icon: "tags",
    });
  };

  // =====================================
  // CLEAR SELECTION
  // =====================================

  const handleClearSelection = () => {
    setSelected([]);
  };

  // =====================================
  // PAGE UI
  // =====================================

  return (
    <main className="min-h-screen p-4 text-[var(--heading)] sm:p-6 lg:p-8">
      <div className="mx-auto max-w-[1600px] space-y-5">
        {/* BACK TO CATEGORIES */}
        <div>
          <Link
            to="/admin/categories"
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--heading)] shadow-sm transition hover:bg-[var(--light-beige)] hover:text-[var(--primary)]"
          >
            <ArrowLeft size={17} />
            Back to Categories
          </Link>
        </div>

        {/* HEADER */}
        <CategoryHeader onAdd={openAddModal} />

        {/* CATEGORIES LIST */}
        <section className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
          {/* FILTERS */}
          <div className="flex flex-col justify-between gap-4 p-4 lg:flex-row lg:items-center">
            <h2 className="font-serif text-xl font-semibold text-[var(--heading)]">
              All Categories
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
                setSort={(value) => {
                  setSort(value);
                  setPage(1);
                }}
              />
            </div>
          </div>

          {/* BULK ACTIONS */}
          {selected.length > 0 && (
            <div className="mx-4 mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--light-beige)] p-4">
              <div className="text-sm font-semibold text-[var(--heading)]">
                {selected.length} Categories Selected
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleBulkActivate}
                  className="flex items-center gap-2 rounded-lg bg-green-100 px-3 py-2 text-sm font-medium text-green-700 transition hover:bg-green-200"
                >
                  <CheckCircle size={16} />
                  Activate
                </button>

                <button
                  type="button"
                  onClick={handleBulkDeactivate}
                  className="flex items-center gap-2 rounded-lg bg-orange-100 px-3 py-2 text-sm font-medium text-orange-700 transition hover:bg-orange-200"
                >
                  <Ban size={16} />
                  Deactivate
                </button>

                <button
                  type="button"
                  onClick={handleBulkDelete}
                  className="flex items-center gap-2 rounded-lg bg-red-100 px-3 py-2 text-sm font-medium text-red-700 transition hover:bg-red-200"
                >
                  <Trash2 size={16} />
                  Delete
                </button>

                <button
                  type="button"
                  onClick={handleClearSelection}
                  className="flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm font-medium text-[var(--heading)] transition hover:bg-[var(--background)]"
                >
                  <X size={16} />
                  Clear
                </button>
              </div>
            </div>
          )}

          {/* TABLE */}
          <CategoriesTable
            categories={visibleCategories}
            selected={selected}
            setSelected={setSelected}
            onView={handleView}
            onEdit={openEditModal}
            onDelete={setDeleteTarget}
          />

          {/* PAGINATION */}
          <CategoryPagination
            page={page}
            setPage={setPage}
            totalPages={totalPages}
            pageSize={pageSize}
            setPageSize={(value) => {
              setPageSize(value);
              setPage(1);
            }}
            totalItems={filteredCategories.length}
          />
        </section>
      </div>

      {/* ADD / EDIT MODAL */}
      <CategoryFormModal
        open={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditingCategory(null);
        }}
        category={editingCategory}
        onSave={handleSaveCategory}
      />

      {/* VIEW CATEGORY MODAL */}
      <ViewCategoryModal
        category={viewCategory}
        onClose={() => setViewCategory(null)}
      />

      {/* DELETE CONFIRMATION */}
      <DeleteCategoryModal
        category={deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteCategory}
      />
    </main>
  );
}
