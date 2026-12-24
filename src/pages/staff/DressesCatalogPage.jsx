import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import useDresses from "../../hooks/useDresses";
import { getDressStockHistory } from "../../services/storage/dressStorage";
import categoriesData from "../../data/categoriesData";
import {
  CatalogHeader,
  CatalogSummary,
  CatalogToolbar,
  DressCatalogCard,
  DressDetailsDrawer,
  DeleteDressModal,
  CatalogCategories,
  RecentAdditions,
  CollectionBanner,
  CatalogPagination,
  CatalogEmptyState,
} from "../../components/staff-panel/catalog/CatalogComponents";

const getStockStatus = (quantity) => {
  const qty = Number(quantity) || 0;
  if (qty <= 0) return "Out of Stock";
  if (qty <= 5) return "Low Stock";
  return "In Stock";
};

export default function DressesCatalogPage() {
  const navigate = useNavigate();
  const { dresses, updateDress, deleteDress } = useDresses();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");
  const [stock, setStock] = useState("");
  const [sort, setSort] = useState("newest");
  const [selectedDress, setSelectedDress] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);
  const [deleteMessage, setDeleteMessage] = useState("");

  const categories = useMemo(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("smartstock_categories") || "null",
      );
      const source =
        Array.isArray(saved) && saved.length > 0 ? saved : categoriesData;

      return [
        ...new Set(
          source
            .map((item) => (typeof item === "string" ? item : item.name))
            .filter(Boolean),
        ),
      ];
    } catch {
      return categoriesData.map((item) => item.name);
    }
  }, []);

  const sizes = useMemo(
    () => [...new Set(dresses.map((d) => d.size).filter(Boolean))].sort(),
    [dresses],
  );
  const colors = useMemo(
    () => [...new Set(dresses.map((d) => d.color).filter(Boolean))].sort(),
    [dresses],
  );

  const filteredDresses = useMemo(() => {
    let result = [...dresses];

    if (search.trim()) {
      const term = search.toLowerCase().trim();
      result = result.filter((d) =>
        [d.name, d.id, d.sku, d.category, d.color, d.size].some((value) =>
          String(value || "")
            .toLowerCase()
            .includes(term),
        ),
      );
    }

    if (category) {
      result = result.filter(
        (d) =>
          String(d.category || "")
            .trim()
            .toLowerCase() ===
          String(category || "")
            .trim()
            .toLowerCase(),
      );
    }

    if (size) {
      result = result.filter(
        (d) => String(d.size || "").toLowerCase() === size.toLowerCase(),
      );
    }

    if (color) {
      result = result.filter(
        (d) => String(d.color || "").toLowerCase() === color.toLowerCase(),
      );
    }

    if (stock) {
      result = result.filter((d) => getStockStatus(d.quantity) === stock);
    }

    result.sort((a, b) => {
      switch (sort) {
        case "oldest":
          return new Date(a.createdAt || 0) - new Date(b.createdAt || 0);
        case "price-low":
          return Number(a.price || 0) - Number(b.price || 0);
        case "price-high":
          return Number(b.price || 0) - Number(a.price || 0);
        case "name-az":
          return String(a.name || "").localeCompare(String(b.name || ""));
        case "name-za":
          return String(b.name || "").localeCompare(String(a.name || ""));
        case "popular":
          return (
            Number(b.favoriteCount || b.popularity || 0) +
            (b.isFavorite ? 1 : 0) -
            (Number(a.favoriteCount || a.popularity || 0) +
              (a.isFavorite ? 1 : 0))
          );
        default:
          return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
      }
    });

    return result;
  }, [dresses, search, category, size, color, stock, sort]);

  const totalPages = Math.ceil(filteredDresses.length / pageSize);
  const currentPage = Math.min(page, Math.max(totalPages, 1));
  const visibleDresses = filteredDresses.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );
  const moveLastCard =
    visibleDresses.length > 1 && visibleDresses.length % 2 === 1;
  const catalogDresses = moveLastCard
    ? visibleDresses.slice(0, -1)
    : visibleDresses;
  const lastCard = moveLastCard
    ? visibleDresses[visibleDresses.length - 1]
    : null;

  const resetFilters = () => {
    setSearch("");
    setCategory("");
    setSize("");
    setColor("");
    setStock("");
    setSort("newest");
    setPage(1);
  };

  const toggleFavorite = (dress) => {
    updateDress(dress.id, { isFavorite: !dress.isFavorite });
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;

    const name = String(deleteTarget.name || "")
      .trim()
      .toLowerCase();
    const id = String(deleteTarget.id);

    const hasRental = (() => {
      try {
        const rentals = JSON.parse(
          localStorage.getItem("smartstock_rentals") || "[]",
        );
        return rentals.some(
          (item) =>
            String(item.dressId || "") === id ||
            String(item.dress || "")
              .trim()
              .toLowerCase() === name,
        );
      } catch {
        return false;
      }
    })();

    const hasOrder = (() => {
      try {
        const orders = JSON.parse(
          localStorage.getItem("smartstock_orders") || "[]",
        );
        return orders.some(
          (item) =>
            String(item.dressId || item.productId || "") === id ||
            String(item.dress || item.dressName || item.productName || "")
              .trim()
              .toLowerCase() === name,
        );
      } catch {
        return false;
      }
    })();

    const hasStockHistory = getDressStockHistory(deleteTarget.id).length > 0;

    if (hasRental || hasOrder || hasStockHistory) {
      setDeleteMessage(
        "This dress has linked rental, order, or stock history records and cannot be deleted.",
      );
      return;
    }

    deleteDress(deleteTarget.id);
    setPage(1);
    setDeleteTarget(null);
    setDeleteMessage("");
    if (selectedDress?.id === deleteTarget.id) setSelectedDress(null);
  };

  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8">
      <CatalogHeader
        onExport={() =>
          window.alert("Catalog export will be available in a future update.")
        }
        onAdd={() => navigate("/admin/dresses/add")}
      />

      <CatalogSummary dresses={dresses} />

      <CollectionBanner onManage={() => navigate("/admin/inventory")} />

      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[250px_minmax(0,1fr)]">
        <aside className="space-y-5">
          <CatalogCategories
            categories={categories}
            dresses={dresses}
            selected={category}
            onSelect={(value) => {
              setCategory(value);
              setPage(1);
            }}
          />
          <RecentAdditions
            dresses={dresses}
            onViewAll={() => {
              resetFilters();
              setSort("newest");
              setPage(1);
              document
                .getElementById("catalog-results")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            onSelect={setSelectedDress}
          />
          {lastCard && (
            <div className="mt-5">
              <DressCatalogCard
                dress={lastCard}
                onView={setSelectedDress}
                onEdit={(item) => {
                  setSelectedDress(null);
                  navigate(`/admin/dresses/${item.id}/edit`, {
                    state: { from: "catalog" },
                  });
                }}
                onDelete={(item) => {
                  setDeleteTarget(item);
                  setDeleteMessage("");
                }}
                onFavorite={toggleFavorite}
              />
            </div>
          )}
        </aside>

        <section
          id="catalog-section"
          className="min-w-0 space-y-5 scroll-mt-24"
        >
          <CatalogToolbar
            search={search}
            setSearch={(value) => {
              setSearch(value);
              setPage(1);
            }}
            category={category}
            setCategory={(value) => {
              setCategory(value);
              setPage(1);
            }}
            size={size}
            setSize={(value) => {
              setSize(value);
              setPage(1);
            }}
            color={color}
            setColor={(value) => {
              setColor(value);
              setPage(1);
            }}
            sizes={sizes}
            colors={colors}
            stock={stock}
            setStock={(value) => {
              setStock(value);
              setPage(1);
            }}
            sort={sort}
            setSort={(value) => {
              setSort(value);
              setPage(1);
            }}
            categories={categories}
            onReset={resetFilters}
          />

          <div className="flex items-center justify-between">
            <p
              id="catalog-results"
              className="scroll-mt-24 text-sm text-[var(--secondary)]"
            >
              Showing {visibleDresses.length} of {filteredDresses.length}{" "}
              dresses
            </p>
          </div>

          {visibleDresses.length ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 2xl:grid-cols-3">
              {catalogDresses.map((dress) => (
                <DressCatalogCard
                  key={dress.id}
                  dress={dress}
                  onView={setSelectedDress}
                  onEdit={(item) => {
                    setSelectedDress(null);
                    navigate(`/admin/dresses/${item.id}/edit`, {
                      state: { from: "catalog" },
                    });
                  }}
                  onDelete={(item) => {
                    setDeleteTarget(item);
                    setDeleteMessage("");
                  }}
                  onFavorite={toggleFavorite}
                />
              ))}
            </div>
          ) : (
            <CatalogEmptyState onReset={resetFilters} />
          )}

          <CatalogPagination
            page={currentPage}
            totalPages={totalPages}
            onPageChange={setPage}
            pageSize={pageSize}
            onPageSizeChange={(value) => {
              setPageSize(value);
              setPage(1);
            }}
          />
        </section>
      </div>

      <DressDetailsDrawer
        dress={selectedDress}
        onClose={() => setSelectedDress(null)}
        onEdit={(item) => {
          setSelectedDress(null);
          navigate(`/admin/dresses/${item.id}/edit`, {
            state: { from: "catalog" },
          });
        }}
      />

      <DeleteDressModal
        dress={deleteTarget}
        onCancel={() => {
          setDeleteTarget(null);
          setDeleteMessage("");
        }}
        onConfirm={confirmDelete}
        message={deleteMessage || undefined}
      />
    </div>
  );
}
