import { AlertTriangle, PackageX, ArrowRight } from "lucide-react";

function StockAlerts({ stockAlerts = [], onAlertClick }) {
  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">

      {/* Section Header */}
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[var(--heading)]">
            Stock Alerts
          </h2>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Dresses that need your attention
          </p>
        </div>

        <span className="rounded-full bg-[#E9EDE5] px-3 py-1 text-sm font-semibold text-[#3F5345]">
          {stockAlerts.length} Alerts
        </span>
      </div>

      {/* Alert List */}
      {stockAlerts.length > 0 ? (
        <div className="space-y-3">

          {stockAlerts.slice(0, 5).map((dress) => {
            const quantity = Number(dress.quantity) || 0;
            const isOutOfStock = quantity === 0;

            return (
              <button
                type="button"
                onClick={() => onAlertClick?.(dress)}
                key={dress.id || dress._id || dress.sku}
                className="flex w-full items-center gap-3 rounded-xl border border-[var(--border)] p-3 text-left transition hover:border-[#5F6F5C] hover:bg-[var(--background)]"
              >

                {/* Alert Icon */}
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    isOutOfStock
                      ? "bg-red-50 text-red-600"
                      : "bg-[#E9EDE5] text-[#5F6F5C]"
                  }`}
                >
                  {isOutOfStock ? (
                    <PackageX size={20} />
                  ) : (
                    <AlertTriangle size={20} />
                  )}
                </div>

                {/* Dress Information */}
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-semibold text-[var(--heading)]">
                    {dress.name || "Unnamed Dress"}
                  </h3>

                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    SKU: {dress.sku || "N/A"}
                  </p>
                </div>

                {/* Stock Quantity */}
                <div className="shrink-0 text-right">
                  <p
                    className={`text-sm font-bold ${
                      isOutOfStock
                        ? "text-red-600"
                        : "text-[#5F6F5C]"
                    }`}
                  >
                    {quantity} left
                  </p>

                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {isOutOfStock ? "Out of Stock" : "Low Stock"}
                  </p>
                </div>

              </button>
            );
          })}

        </div>
      ) : (
        <div className="flex min-h-32 flex-col items-center justify-center text-center">
          <div className="mb-3 rounded-full bg-emerald-50 p-3 text-emerald-600">
            <AlertTriangle size={22} />
          </div>

          <p className="font-semibold text-[var(--heading)]">
            All stock levels are healthy
          </p>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            There are no low-stock or out-of-stock dresses.
          </p>
        </div>
      )}

    </section>
  );
}

export default StockAlerts;

