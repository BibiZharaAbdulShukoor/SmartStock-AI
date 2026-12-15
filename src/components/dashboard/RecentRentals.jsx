import { CalendarDays, ArrowUpRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

function RecentRentals({ rentals = [] }) {
  const navigate = useNavigate();
  function getStatusStyle(status) {
    const value = String(status ?? "").toLowerCase();

    if (["active", "ongoing", "rented"].includes(value)) {
      return {
        backgroundColor: "rgba(34, 197, 94, 0.12)",
        color: "#22C55E",
      };
    }

    if (["pending", "reserved"].includes(value)) {
      return {
        backgroundColor: "var(--light-beige)",
        color: "var(--primary)",
      };
    }

    if (["returned", "completed"].includes(value)) {
      return {
        backgroundColor: "var(--light-beige)",
        color: "var(--champagne)",
      };
    }

    return {
      backgroundColor: "var(--border)",
      color: "var(--text-secondary)",
    };
  }

  function formatDate(value) {
    if (!value) return "Date not available";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "Date not available";

    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  return (
    <div
      className="h-full w-full overflow-hidden rounded-2xl border p-4 shadow-sm transition-colors duration-300 sm:p-5"
      style={{
        backgroundColor: "var(--surface)",
        borderColor: "var(--border)",
        boxShadow: "var(--shadow)",
      }}
    >
      <div
        className="flex items-center justify-between gap-3 border-b p-5"
        style={{ borderColor: "var(--border)" }}
      >
        <div>
          <div className="flex items-center gap-2">
            <CalendarDays size={19} style={{ color: "var(--primary)" }} />

            <h2
              className="text-lg font-bold"
              style={{ color: "var(--heading)" }}
            >
              Recent Rentals
            </h2>
          </div>

          <p
            className="mt-1 text-xs"
            style={{ color: "var(--text-secondary)" }}
          >
            Latest rental activities
          </p>
        </div>

        <Link
          to="/admin/rentals"
          className="flex items-center gap-1 whitespace-nowrap text-sm font-semibold transition-colors"
          style={{ color: "var(--primary)" }}
        >
          View All
          <ArrowUpRight size={16} />
        </Link>
      </div>

      {rentals.length === 0 ? (
        <div className="px-5 py-12 text-center">
          <CalendarDays
            size={30}
            className="mx-auto"
            style={{ color: "var(--champagne)" }}
          />

          <p
            className="mt-3 text-sm font-medium"
            style={{ color: "var(--heading)" }}
          >
            No rentals yet
          </p>

          <p
            className="mt-1 text-xs"
            style={{ color: "var(--text-secondary)" }}
          >
            New rental records will appear here.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[570px] text-left">
            <thead
              style={{
                backgroundColor: "var(--light-beige)",
              }}
            >
              <tr
                className="text-xs font-semibold"
                style={{ color: "var(--text-secondary)" }}
              >
                <th className="px-5 py-3">Customer</th>
                <th className="px-5 py-3">Dress</th>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {rentals.map((rental, index) => {
                const rentalId = rental.id ?? rental._id;

                const customer =
                  rental.customerName ??
                  rental.customer?.name ??
                  rental.customer ??
                  "Unknown Customer";

                const dress =
                  rental.dressName ??
                  rental.dress?.name ??
                  rental.dress ??
                  "Unknown Dress";

                const date =
                  rental.reservationDate ?? rental.rentalDate ?? rental.createdAt ?? rental.date;

                return (
                  <tr
                    key={rentalId ?? index}
                    onClick={() => rentalId && navigate(`/admin/rentals/${rentalId}`)}
                    onKeyDown={(event) => {
                      if (rentalId && (event.key === "Enter" || event.key === " ")) {
                        event.preventDefault();
                        navigate(`/admin/rentals/${rentalId}`);
                      }
                    }}
                    tabIndex={rentalId ? 0 : undefined}
                    role={rentalId ? "link" : undefined}
                    className="border-b text-sm transition-colors duration-200 last:border-b-0"
                    style={{ borderColor: "var(--border)" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor =
                        "var(--light-beige)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "transparent";
                    }}
                  >
                    <td
                      className="whitespace-nowrap px-5 py-4 font-medium"
                      style={{ color: "var(--heading)" }}
                    >
                      {typeof customer === "object"
                        ? (customer.name ?? "Unknown Customer")
                        : customer}
                    </td>

                    <td
                      className="whitespace-nowrap px-5 py-4"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {typeof dress === "object"
                        ? (dress.name ?? "Unknown Dress")
                        : dress}
                    </td>

                    <td
                      className="whitespace-nowrap px-5 py-4"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {formatDate(date)}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4">
                      <span
                        className="rounded-full px-3 py-1.5 text-xs font-semibold capitalize"
                        style={getStatusStyle(rental.status)}
                      >
                        {rental.status ?? "Unknown"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default RecentRentals;



