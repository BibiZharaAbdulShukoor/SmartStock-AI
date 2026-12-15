import { ArrowDownUp } from "lucide-react";

const OrderSort = ({
  sortBy = "newest",
  onSortChange,
}) => {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <label
        htmlFor="order-sort"
        className="flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)]"
      >
        <ArrowDownUp size={17} />
        Sort by:
      </label>

      <select
        id="order-sort"
        value={sortBy}
        onChange={(event) => onSortChange?.(event.target.value)}
        className="h-10 min-w-[190px] rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-sm text-[var(--heading)] outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/10"
      >
        <option value="newest">Newest First</option>
        <option value="oldest">Oldest First</option>
        <option value="highest">Highest Amount</option>
        <option value="lowest">Lowest Amount</option>
        <option value="customer-az">Customer A–Z</option>
        <option value="customer-za">Customer Z–A</option>
      </select>
    </div>
  );
};

export default OrderSort;

