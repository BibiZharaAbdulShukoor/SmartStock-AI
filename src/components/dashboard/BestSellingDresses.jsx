import { useEffect, useState } from "react";
import { TrendingUp, Shirt } from "lucide-react";

function BestSellingDresses() {
  const [dresses, setDresses] = useState([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("smartstock_dresses") || "[]",
      );

      const sorted = saved
        .map((dress) => ({
          ...dress,
          soldCount: Number(
            dress.soldQuantity ??
              dress.totalSold ??
              dress.sold ??
              dress.sales ??
              0,
          ),
        }))
        .filter((dress) => dress.soldCount > 0)
        .sort((a, b) => b.soldCount - a.soldCount)
        .slice(0, 5);

      setDresses(sorted);
    } catch (error) {
      console.error("Could not load best-selling dresses:", error);
      setDresses([]);
    }
  }, []);

  return (
    <div
      className="h-full w-full rounded-2xl border p-4 shadow-sm transition-colors duration-300 sm:p-5"
      style={{
        backgroundColor: "var(--surface)",
        borderColor: "var(--border)",
        boxShadow: "var(--shadow)",
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2
            className="text-base font-bold"
            style={{ color: "var(--heading)" }}
          >
            Best-Selling Dresses
          </h2>

          <p
            className="mt-1 text-xs"
            style={{ color: "var(--text-secondary)" }}
          >
            Top performing products
          </p>
        </div>

        <div
          className="rounded-lg p-2"
          style={{
            backgroundColor: "var(--light-beige)",
            color: "var(--primary)",
          }}
        >
          <TrendingUp size={19} />
        </div>
      </div>

      {/* Dresses List */}
      <div className="mt-5 space-y-4">
        {dresses.length > 0 ? (
          dresses.map((dress, index) => (
            <div
              key={dress.id ?? dress._id ?? dress.name ?? index}
              className="flex items-center gap-3"
            >
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg"
                style={{
                  backgroundColor: "var(--light-beige)",
                }}
              >
                {dress.image || dress.imageUrl ? (
                  <img
                    src={dress.image ?? dress.imageUrl}
                    alt={dress.name ?? "Dress"}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Shirt size={19} style={{ color: "var(--primary)" }} />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p
                  className="truncate text-xs font-semibold"
                  style={{ color: "var(--heading)" }}
                >
                  {dress.name ?? dress.title ?? "Unnamed Dress"}
                </p>

                <p
                  className="mt-1 text-[11px]"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {dress.soldCount} sold
                </p>
              </div>

              <span
                className="shrink-0 rounded-lg px-2 py-1 text-[10px] font-semibold"
                style={{
                  backgroundColor: "var(--light-beige)",
                  color: "var(--primary)",
                }}
              >
                #{index + 1}
              </span>
            </div>
          ))
        ) : (
          <div className="flex min-h-[190px] flex-col items-center justify-center text-center">
            <div
              className="rounded-full p-3"
              style={{
                backgroundColor: "var(--light-beige)",
                color: "var(--primary)",
              }}
            >
              <Shirt size={23} />
            </div>

            <p
              className="mt-3 text-xs font-semibold"
              style={{ color: "var(--heading)" }}
            >
              No sales data available
            </p>

            <p
              className="mt-1 text-[11px]"
              style={{ color: "var(--text-secondary)" }}
            >
              Sold dress quantities will appear here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default BestSellingDresses;
