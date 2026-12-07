import { AlertTriangle, Shirt, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

function LowStockProducts({ products = [] }) {
  function getQuantity(product) {
    return Number(
      product.quantity ?? product.stock ?? product.totalQuantity ?? 0,
    );
  }

  return (
    <div
      className="h-full w-full overflow-hidden rounded-2xl border shadow-sm transition-colors duration-300"
      style={{
        backgroundColor: "var(--surface)",
        borderColor: "var(--border)",
        boxShadow: "var(--shadow)",
      }}
    >
      <div
        className="flex items-center justify-between gap-3 border-b p-4 sm:p-5"
        style={{ borderColor: "var(--border)" }}
      >
        <div>
          <div className="flex items-center gap-2">
            <AlertTriangle size={19} style={{ color: "var(--primary)" }} />

            <h2
              className="text-lg font-bold"
              style={{ color: "var(--heading)" }}
            >
              Low Stock Dresses
            </h2>
          </div>

          <p
            className="mt-1 text-xs"
            style={{ color: "var(--text-secondary)" }}
          >
            Dresses that need attention
          </p>
        </div>

        <Link
          to="/admin/inventory"
          className="flex items-center gap-1 whitespace-nowrap text-sm font-semibold transition-colors"
          style={{ color: "var(--primary)" }}
        >
          View All
          <ArrowUpRight size={16} />
        </Link>
      </div>

      {products.length === 0 ? (
        <div className="px-5 py-12 text-center">
          <Shirt
            size={30}
            className="mx-auto"
            style={{ color: "var(--champagne)" }}
          />

          <p
            className="mt-3 text-sm font-medium"
            style={{ color: "var(--heading)" }}
          >
            No low-stock products
          </p>

          <p
            className="mt-1 text-xs"
            style={{ color: "var(--text-secondary)" }}
          >
            Your inventory has no low-stock alerts.
          </p>
        </div>
      ) : (
        <div>
          {products.map((product, index) => {
            const quantity = getQuantity(product);

            return (
              <div
                key={product.id ?? product._id ?? index}
                className="flex items-center justify-between gap-3 border-b p-4 transition-colors duration-200 last:border-b-0 sm:p-5"
                style={{ borderColor: "var(--border)" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "var(--light-beige)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                }}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className="shrink-0 rounded-xl p-3"
                    style={{
                      backgroundColor: "var(--light-beige)",
                      color: "var(--primary)",
                    }}
                  >
                    <Shirt size={21} />
                  </div>

                  <div className="min-w-0">
                    <p
                      className="truncate text-sm font-semibold"
                      style={{ color: "var(--heading)" }}
                    >
                      {product.name ?? product.title ?? "Unnamed Dress"}
                    </p>

                    <p
                      className="mt-1 text-xs"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {product.category ?? "Uncategorized"}
                    </p>
                  </div>
                </div>

                <span
                  className="shrink-0 rounded-lg px-3 py-2 text-xs font-semibold"
                  style={{
                    backgroundColor:
                      quantity === 0 ? "var(--border)" : "var(--light-beige)",
                    color:
                      quantity === 0
                        ? "var(--text-secondary)"
                        : "var(--primary)",
                  }}
                >
                  {quantity === 0 ? "Out of stock" : `${quantity} left`}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default LowStockProducts;
