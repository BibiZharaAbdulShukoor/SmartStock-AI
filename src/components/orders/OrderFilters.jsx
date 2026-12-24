import { useState } from "react";
import {
  Search,
  SlidersHorizontal,
  X,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

const OrderFilters = ({
  searchTerm = "",
  onSearchChange,
  statusFilter = "All",
  onStatusChange,
  paymentFilter = "All",
  onPaymentChange,
  dateFrom = "",
  onDateFromChange,
  dateTo = "",
  onDateToChange,
  customerFilter = "All",
  onCustomerChange,
  customers = [],
  categoryFilter = "All",
  onCategoryChange,
  categories = [],
  minAmount = "",
  onMinAmountChange,
  maxAmount = "",
  onMaxAmountChange,
  methodFilter = "All",
  onMethodChange,
  onReset,
}) => {
  const [showMoreFilters, setShowMoreFilters] = useState(false);

  const hasActiveFilters =
    searchTerm !== "" ||
    statusFilter !== "All" ||
    paymentFilter !== "All" ||
    dateFrom !== "" ||
    dateTo !== "" ||
    customerFilter !== "All" ||
    categoryFilter !== "All" ||
    minAmount !== "" ||
    maxAmount !== "" ||
    methodFilter !== "All";

  const selectClass =
    "h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-sm text-[var(--heading)] outline-none transition focus:border-[var(--primary)]";

  const inputClass =
    "h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-sm text-[var(--heading)] outline-none transition focus:border-[var(--primary)]";

  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm">
      {/* Header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={18} className="text-[var(--primary)]" />

          <h3 className="font-semibold text-[var(--heading)]">
            Search & Filters
          </h3>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--primary)] transition hover:opacity-75"
          >
            <X size={15} />
            Clear Filters
          </button>
        )}
      </div>

      {/* Main Filters */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {/* Search */}
        <div className="relative">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
          />

          <input
            type="text"
            value={searchTerm}
            onChange={(event) => onSearchChange?.(event.target.value)}
            placeholder="Search order, customer, dress..."
            className={`${inputClass} pl-10`}
          />
        </div>

        {/* Order Status */}
        <select
          value={statusFilter}
          onChange={(event) => onStatusChange?.(event.target.value)}
          className={selectClass}
        >
          <option value="All">All Order Statuses</option>

          {[
            "Pending",
            "Confirmed",
            "Processing",
            "Shipped",
            "Delivered",
            "Completed",
            "Cancelled",
            "Returned",
          ].map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>

        {/* Payment Status */}
        <select
          value={paymentFilter}
          onChange={(event) => onPaymentChange?.(event.target.value)}
          className={selectClass}
        >
          <option value="All">All Payment Statuses</option>

          {["Pending", "Paid", "Partial", "Failed", "Refunded"].map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </div>

      {/* More Filters Button */}
      <div className="mt-4 flex justify-start">
        <button
          type="button"
          onClick={() => setShowMoreFilters((previous) => !previous)}
          aria-expanded={showMoreFilters}
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--background)] px-4 py-2.5 text-sm font-semibold text-[var(--primary)] transition hover:border-[var(--primary)] hover:bg-[var(--light-beige)]"
        >
          <SlidersHorizontal size={16} />

          {showMoreFilters ? "Hide Filters" : "More Filters"}

          {showMoreFilters ? (
            <ChevronUp size={16} />
          ) : (
            <ChevronDown size={16} />
          )}
        </button>
      </div>

      {/* Additional Filters */}
      {showMoreFilters && (
        <div className="mt-4 border-t border-[var(--border)] pt-4">
          <h4 className="mb-4 text-sm font-semibold text-[var(--heading)]">
            Advanced Filters
          </h4>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {/* Date From */}
            <div>
              <label className="mb-1 block text-xs text-[var(--text-secondary)]">
                Order Date From
              </label>

              <input
                type="date"
                value={dateFrom}
                onChange={(event) => onDateFromChange?.(event.target.value)}
                className={inputClass}
              />
            </div>

            {/* Date To */}
            <div>
              <label className="mb-1 block text-xs text-[var(--text-secondary)]">
                Order Date To
              </label>

              <input
                type="date"
                value={dateTo}
                onChange={(event) => onDateToChange?.(event.target.value)}
                className={inputClass}
              />
            </div>

            {/* Customers */}
            <select
              value={customerFilter}
              onChange={(event) => onCustomerChange?.(event.target.value)}
              className={selectClass}
            >
              <option value="All">All Customers</option>

              {customers.map((customer) => (
                <option key={customer} value={customer}>
                  {customer}
                </option>
              ))}
            </select>

            {/* Categories */}
            <select
              value={categoryFilter}
              onChange={(event) => onCategoryChange?.(event.target.value)}
              className={selectClass}
            >
              <option value="All">All Dress Categories</option>

              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            {/* Minimum Amount */}
            <input
              type="number"
              min="0"
              value={minAmount}
              onChange={(event) => onMinAmountChange?.(event.target.value)}
              placeholder="Minimum amount ($)"
              className={inputClass}
            />

            {/* Maximum Amount */}
            <input
              type="number"
              min="0"
              value={maxAmount}
              onChange={(event) => onMaxAmountChange?.(event.target.value)}
              placeholder="Maximum amount ($)"
              className={inputClass}
            />

            {/* Payment Methods */}
            <select
              value={methodFilter}
              onChange={(event) => onMethodChange?.(event.target.value)}
              className={selectClass}
            >
              <option value="All">All Payment Methods</option>

              {["Cash", "Bank Transfer", "Card", "Online"].map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
    </section>
  );
};

export default OrderFilters;
