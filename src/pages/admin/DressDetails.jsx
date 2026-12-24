import { ArrowLeft, Pencil, Check, Package, Tag } from "lucide-react";

import { Link, useNavigate, useParams } from "react-router-dom";

import useDresses from "../../hooks/useDresses";
import StockBadge from "../../components/dresses/StockBadge";

import { formatPrice, COLOR_HEX } from "../../utils/dressUtils";

export default function DressDetails() {
  const { id } = useParams();

  const { dresses } = useDresses();

  const navigate = useNavigate();

  const dress = dresses.find((item) => String(item.id) === String(id));

  /* =========================================
     DRESS NOT FOUND
  ========================================= */

  if (!dress) {
    return (
      <main className="min-h-screen bg-[var(--background)] p-8">
        <h1 className="text-2xl font-semibold text-[var(--heading)]">
          Dress not found
        </h1>

        <button
          onClick={() => navigate("/admin/dresses")}
          className="mt-4 text-[var(--primary)] underline"
        >
          Back to dresses
        </button>
      </main>
    );
  }

  /* =========================================
     NORMALIZE OLD AND NEW DATA
  ========================================= */

  const sizes =
    Array.isArray(dress.sizes) && dress.sizes.length
      ? [...new Set(dress.sizes)]
      : dress.size
        ? [dress.size]
        : [];

  const colors =
    Array.isArray(dress.colors) && dress.colors.length
      ? [...new Set(dress.colors)]
      : dress.color
        ? [dress.color]
        : [];

  /*
    New dresses:
    Read exact quantity from each variant.

    Old dresses:
    Display their old total quantity using
    their available color and size information.
  */

  const hasVariants =
    Array.isArray(dress.variants) && dress.variants.length > 0;

  const variants = hasVariants
    ? dress.variants
    : colors.flatMap((color, colorIndex) =>
        sizes.map((size, sizeIndex) => ({
          color,
          size,
          quantity:
            colorIndex === 0 && sizeIndex === 0
              ? Number(dress.quantity) || 0
              : 0,
        })),
      );

  const totalQuantity = hasVariants
    ? variants.reduce(
        (total, item) => total + Math.max(0, Number(item.quantity) || 0),
        0,
      )
    : Number(dress.quantity) || 0;

  /* =========================================
     DETAILS
  ========================================= */

  const details = [
    ["SKU / Product Code", dress.sku || "—"],
    ["Category", dress.category || "—"],
    ["Price", formatPrice(dress.price)],
    ["Total Quantity", totalQuantity],
    ["Date Added", dress.createdAt || "—"],
  ];

  /* =========================================
     STOCK STATUS
  ========================================= */

  const getVariantStatus = (quantity) => {
    if (quantity <= 0) return "Out of Stock";
    if (quantity <= 5) return "Low Stock";
    return "In Stock";
  };

  return (
    <main className="min-h-screen p-4 transition-colors duration-300 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-5xl">
        {/* BACK */}

        <Link
          to="/admin/dresses"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary)] transition-colors hover:text-[var(--primary-hover)]"
        >
          <ArrowLeft size={17} />
          Back to Dresses
        </Link>

        {/* MAIN CARD */}

        <section className="grid overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm transition-colors duration-300 md:grid-cols-2">
          {/* IMAGE */}

          <div className="min-h-[420px] bg-[var(--light-beige)] p-5">
            <img
              src={dress.image || "https://placehold.co/600x800?text=Dress"}
              alt={dress.name}
              className="h-full max-h-[620px] w-full rounded-xl object-cover"
              onError={(e) => {
                e.currentTarget.src = "https://placehold.co/600x800?text=Dress";
              }}
            />
          </div>

          {/* INFORMATION */}

          <div className="p-6 sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
              Dress Details
            </p>

            <h1 className="mt-3 font-serif text-3xl font-semibold text-[var(--heading)]">
              {dress.name}
            </h1>

            <p className="mt-2 text-2xl font-semibold text-[var(--primary)]">
              {formatPrice(dress.price)}
            </p>

            {/* STOCK BADGE */}

            <div className="mt-5">
              <StockBadge quantity={totalQuantity} />
            </div>

            {/* DESCRIPTION */}

            <p className="mt-6 text-sm leading-7 text-[var(--text-secondary)]">
              {dress.description || "No description provided."}
            </p>

            {/* DETAILS */}

            <div className="mt-7 grid grid-cols-2 gap-4 border-t border-[var(--border)] pt-6">
              {details.map(([label, value]) => (
                <div key={label}>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {label}
                  </p>

                  <p className="mt-1 break-words text-sm font-semibold text-[var(--heading)]">
                    {value}
                  </p>
                </div>
              ))}
            </div>

            {/* AVAILABLE SIZES */}

            <div className="mt-7 border-t border-[var(--border)] pt-6">
              <p className="text-sm font-semibold text-[var(--heading)]">
                Available Sizes
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {sizes.length > 0 ? (
                  sizes.map((size) => (
                    <span
                      key={size}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--light-beige)] px-3 py-2 text-sm font-semibold text-[var(--primary)]"
                    >
                      <Check size={14} />
                      {size}
                    </span>
                  ))
                ) : (
                  <span className="text-sm text-[var(--text-secondary)]">
                    No sizes available
                  </span>
                )}
              </div>
            </div>

            {/* AVAILABLE COLORS */}

            <div className="mt-6">
              <p className="text-sm font-semibold text-[var(--heading)]">
                Available Colors
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {colors.length > 0 ? (
                  colors.map((color) => (
                    <span
                      key={color}
                      className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm font-semibold text-[var(--heading)]"
                    >
                      <span
                        className="h-4 w-4 shrink-0 rounded-full border border-black/10"
                        style={{
                          backgroundColor: COLOR_HEX[color] || "#DDD",
                        }}
                      />

                      {color}
                    </span>
                  ))
                ) : (
                  <span className="text-sm text-[var(--text-secondary)]">
                    No colors available
                  </span>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* VARIANT INVENTORY */}

        <section className="mt-7 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
          {/* HEADER */}

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] p-5 sm:p-6">
            <div>
              <h2 className="flex items-center gap-2 text-lg font-semibold text-[var(--heading)]">
                <Package size={20} className="text-[var(--primary)]" />
                Color & Size Inventory
              </h2>

              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Available stock for each color and size combination.
              </p>
            </div>

            <span className="rounded-xl bg-[var(--light-beige)] px-4 py-2 text-sm font-semibold text-[var(--primary)]">
              {variants.length} Variants
            </span>
          </div>

          {/* TABLE */}

          <div className="overflow-x-auto">
            <table className="w-full min-w-[550px] text-left">
              <thead className="bg-[var(--light-beige)]">
                <tr>
                  <th className="px-5 py-4 text-xs font-semibold text-[var(--heading)]">
                    Color
                  </th>

                  <th className="px-5 py-4 text-xs font-semibold text-[var(--heading)]">
                    Size
                  </th>

                  <th className="px-5 py-4 text-xs font-semibold text-[var(--heading)]">
                    Quantity
                  </th>

                  <th className="px-5 py-4 text-xs font-semibold text-[var(--heading)]">
                    Status
                  </th>
                </tr>
              </thead>

              <tbody>
                {variants.length > 0 ? (
                  variants.map((variant, index) => {
                    const quantity = Math.max(0, Number(variant.quantity) || 0);

                    return (
                      <tr
                        key={`${variant.color}-${variant.size}-${index}`}
                        className="border-t border-[var(--border)] transition-colors hover:bg-[var(--background)]"
                      >
                        {/* COLOR */}

                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <span
                              className="h-4 w-4 rounded-full border border-black/10"
                              style={{
                                backgroundColor:
                                  COLOR_HEX[variant.color] || "#DDD",
                              }}
                            />

                            <span className="text-sm font-semibold text-[var(--heading)]">
                              {variant.color}
                            </span>
                          </div>
                        </td>

                        {/* SIZE */}

                        <td className="px-5 py-4">
                          <span className="rounded-lg bg-[var(--light-beige)] px-3 py-1.5 text-sm font-semibold text-[var(--primary)]">
                            {variant.size}
                          </span>
                        </td>

                        {/* QUANTITY */}

                        <td className="px-5 py-4">
                          <span className="text-sm font-bold text-[var(--heading)]">
                            {quantity} Pieces
                          </span>
                        </td>

                        {/* STATUS */}

                        <td className="px-5 py-4">
                          <span
                            className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${
                              quantity === 0
                                ? "bg-red-100 text-red-700"
                                : quantity <= 5
                                  ? "bg-amber-100 text-amber-700"
                                  : "bg-green-100 text-green-700"
                            }`}
                          >
                            {getVariantStatus(quantity)}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-5 py-10 text-center text-sm text-[var(--text-secondary)]"
                    >
                      No inventory variants available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* TOTAL */}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] bg-[var(--background)] p-5">
            <div>
              <p className="text-xs text-[var(--text-secondary)]">
                Total Available Inventory
              </p>

              <p className="mt-1 text-2xl font-bold text-[var(--primary)]">
                {totalQuantity} Pieces
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm font-semibold text-[var(--heading)]">
              <Package size={18} className="text-[var(--primary)]" />
              {variants.length} Color / Size Combinations
            </div>
          </div>
        </section>

        {/* ACTION BUTTONS */}

        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            to={`/admin/dresses/${dress.id}/edit`}
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--primary-hover)]"
          >
            <Pencil size={16} />
            Edit Dress
          </Link>

          <Link
            to="/admin/dresses"
            className="rounded-xl border border-[var(--border)] px-5 py-3 text-sm font-semibold text-[var(--heading)] transition-colors hover:bg-[var(--light-beige)]"
          >
            Back to Dresses
          </Link>
        </div>
      </div>
    </main>
  );
}
