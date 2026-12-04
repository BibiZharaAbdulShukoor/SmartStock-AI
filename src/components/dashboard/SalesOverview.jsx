/*import { TrendingUp, BarChart3 } from "lucide-react";
import { formatCurrency } from "../../services/dashboard/dashboardService";

function SalesOverview({ data = [], totalRevenue = 0, monthlyRevenue = 0 }) {
  const maxRevenue = Math.max(...data.map((item) => item.revenue), 1);

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-sky-50 p-2 text-[#0CA0C7]">
              <BarChart3 size={20} />
            </div>
            <h2 className="text-lg font-bold text-[#111827]">Sales Overview</h2>
          </div>

          <p className="mt-2 text-sm text-gray-500">
            Monthly revenue performance
          </p>
        </div>

        <span className="rounded-lg bg-gray-50 px-3 py-2 text-xs font-medium text-gray-600">
          This Year
        </span>
      </div>

      <div className="mt-7 flex flex-wrap items-end gap-3">
        <h3 className="text-3xl font-bold text-[#111827]">
          {formatCurrency(totalRevenue)}
        </h3>
        <span className="mb-1 text-xs text-gray-400">
          Total recorded revenue
        </span>
      </div>

      <div className="mt-2 flex items-center gap-2">
        <TrendingUp size={16} className="text-[#0CA0C7]" />
        <span className="text-sm font-semibold text-[#0CA0C7]">
          {formatCurrency(monthlyRevenue)}
        </span>
        <span className="text-xs text-gray-400">Revenue this month</span>
      </div>

      <div className="mt-8 flex h-52 items-end gap-2 sm:gap-4">
        {data.map((item, index) => {
          const height =
            item.revenue > 0
              ? Math.max((item.revenue / maxRevenue) * 100, 4)
              : 0;

          return (
            <div
              key={`${item.month}-${index}`}
              className="group flex h-full flex-1 flex-col items-center justify-end"
              title={`${item.month}: ${formatCurrency(item.revenue)}`}
            >
              <div className="mb-2 hidden text-[10px] text-gray-500 group-hover:block">
                {item.revenue > 0 ? formatCurrency(item.revenue) : ""}
              </div>

              <div className="flex h-full w-full items-end">
                <div
                  style={{ height: `${height}%` }}
                  className={`w-full rounded-t-md transition-all duration-300 ${
                    item.revenue > 0
                      ? "bg-[#61D7E5] group-hover:bg-[#0CA0C7]"
                      : "bg-gray-100"
                  }`}
                />
              </div>

              <span className="mt-3 text-[10px] text-gray-400 sm:text-xs">
                {item.month}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default SalesOverview;*/
