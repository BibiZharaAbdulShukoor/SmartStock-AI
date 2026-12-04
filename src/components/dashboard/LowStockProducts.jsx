/*import { AlertTriangle, Shirt, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

function LowStockProducts({ products = [] }) {
  function getQuantity(product) {
    return Number(
      product.quantity ?? product.stock ?? product.totalQuantity ?? 0,
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
      <div className="flex items-center justify-between gap-3 border-b border-gray-100 p-5">
        <div>
          <div className="flex items-center gap-2">
            <AlertTriangle size={19} className="text-orange-500" />

            <h2 className="text-lg font-bold text-[#111827]">
              Low Stock Products
            </h2>
          </div>

          <p className="mt-1 text-xs text-gray-500">
            Dresses that need attention
          </p>
        </div>

        <Link
          to="/admin/inventory"
          className="flex items-center gap-1 whitespace-nowrap text-sm font-semibold text-[#0CA0C7] hover:text-[#087D9C]"
        >
          View All
          <ArrowUpRight size={16} />
        </Link>
      </div>

      {products.length === 0 ? (
        <div className="px-5 py-12 text-center">
          <Shirt size={30} className="mx-auto text-gray-300" />

          <p className="mt-3 text-sm font-medium text-gray-600">
            No low-stock products
          </p>

          <p className="mt-1 text-xs text-gray-400">
            Your inventory has no low-stock alerts.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-gray-100">
          {products.map((product, index) => {
            const quantity = getQuantity(product);

            return (
              <div
                key={product.id ?? product._id ?? index}
                className="flex items-center justify-between gap-3 p-5 transition-colors hover:bg-gray-50"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="shrink-0 rounded-xl bg-orange-50 p-3 text-orange-500">
                    <Shirt size={21} />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-gray-800">
                      {product.name ?? product.title ?? "Unnamed Dress"}
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      {product.category ?? "Uncategorized"}
                    </p>
                  </div>
                </div>

                <span
                  className={`shrink-0 rounded-lg px-3 py-2 text-xs font-semibold ${
                    quantity === 0
                      ? "bg-red-50 text-red-600"
                      : "bg-orange-50 text-orange-600"
                  }`}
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

export default LowStockProducts;*/
