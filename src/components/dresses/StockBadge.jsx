import { getStockStatus } from "../../utils/dressUtils";

const styles = {
  "In Stock":
    "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-400",
  "Low Stock":
    "bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-400",
  "Out of Stock": "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400",
};

export default function StockBadge({ quantity }) {
  const status = getStockStatus(quantity);

  const dot = {
    "In Stock": "bg-green-600 dark:bg-green-400",
    "Low Stock": "bg-orange-500 dark:bg-orange-400",
    "Out of Stock": "bg-red-600 dark:bg-red-400",
  }[status];

  return (
    <span
      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition-colors duration-300 ${styles[status]}`}
    >
      <span className={`h-2 w-2 rounded-full ${dot}`} />
      {status}
    </span>
  );
}
