/*import { CalendarDays, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

function RecentRentals({ rentals = [] }) {
  function getStatusStyle(status) {
    const value = String(status ?? "").toLowerCase();

    if (["active", "ongoing", "rented"].includes(value)) {
      return "bg-green-50 text-green-600";
    }

    if (["pending", "reserved"].includes(value)) {
      return "bg-orange-50 text-orange-600";
    }

    if (["returned", "completed"].includes(value)) {
      return "bg-sky-50 text-[#0CA0C7]";
    }

    return "bg-gray-100 text-gray-600";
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
    <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
      <div className="flex items-center justify-between gap-3 border-b border-gray-100 p-5">
        <div>
          <div className="flex items-center gap-2">
            <CalendarDays size={19} className="text-[#0CA0C7]" />
            <h2 className="text-lg font-bold text-[#111827]">Recent Rentals</h2>
          </div>

          <p className="mt-1 text-xs text-gray-500">Latest rental activities</p>
        </div>

        <Link
          to="/admin/rentals"
          className="flex items-center gap-1 whitespace-nowrap text-sm font-semibold text-[#0CA0C7] hover:text-[#087D9C]"
        >
          View All
          <ArrowUpRight size={16} />
        </Link>
      </div>

      {rentals.length === 0 ? (
        <div className="px-5 py-12 text-center">
          <CalendarDays size={30} className="mx-auto text-gray-300" />
          <p className="mt-3 text-sm font-medium text-gray-600">
            No rentals yet
          </p>
          <p className="mt-1 text-xs text-gray-400">
            New rental records will appear here.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[570px] text-left">
            <thead className="bg-gray-50">
              <tr className="text-xs font-semibold text-gray-500">
                <th className="px-5 py-3">Customer</th>
                <th className="px-5 py-3">Dress</th>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {rentals.map((rental, index) => {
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
                  rental.rentalDate ?? rental.createdAt ?? rental.date;

                return (
                  <tr
                    key={rental.id ?? rental._id ?? index}
                    className="text-sm transition-colors hover:bg-gray-50"
                  >
                    <td className="whitespace-nowrap px-5 py-4 font-medium text-gray-800">
                      {typeof customer === "object"
                        ? (customer.name ?? "Unknown Customer")
                        : customer}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                      {typeof dress === "object"
                        ? (dress.name ?? "Unknown Dress")
                        : dress}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-gray-500">
                      {formatDate(date)}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${getStatusStyle(
                          rental.status,
                        )}`}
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

export default RecentRentals;*/
