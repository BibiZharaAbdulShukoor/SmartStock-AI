import { Link } from "react-router-dom";
import { TrendingUp, Shirt } from "lucide-react";

function BestSellingDresses({ dresses = [] }) {
  return (
    <div
      className="h-full w-full rounded-2xl border p-4 shadow-sm transition-colors duration-300 sm:p-5"
      style={{
        backgroundColor: "var(--surface)",
        borderColor: "var(--border)",
        boxShadow: "var(--shadow)",
      }}
    >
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

      <div className="mt-5 space-y-4">
        {dresses.length > 0 ? (
          dresses.map((dress, index) => {
            const dressId = dress.id ?? dress._id;

            const dressName = dress.name ?? dress.title ?? "Unnamed Dress";

            const firstLetter = dressName.trim().charAt(0).toUpperCase();

            const content = (
              <>
                {/* Dress Initial Icon */}
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                  style={{
                    backgroundColor: "var(--light-beige)",
                    color: "var(--primary)",
                  }}
                >
                  {firstLetter ? (
                    <span className="text-base font-bold">{firstLetter}</span>
                  ) : (
                    <Shirt size={19} />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p
                    className="truncate text-xs font-semibold"
                    style={{ color: "var(--heading)" }}
                  >
                    {dressName}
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
              </>
            );

            return dressId ? (
              <Link
                key={dressId}
                to={`/admin/dresses/${dressId}`}
                className="flex items-center gap-3 rounded-lg outline-none transition-opacity hover:opacity-75 focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
              >
                {content}
              </Link>
            ) : (
              <div
                key={dress.name ?? index}
                className="flex items-center gap-3"
              >
                {content}
              </div>
            );
          })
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
              Paid order quantities will appear here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default BestSellingDresses;
