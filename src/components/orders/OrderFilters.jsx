import { Search, SlidersHorizontal, X } from "lucide-react";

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
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={18} className="text-[var(--primary)]" />
          <h3 className="font-semibold text-[var(--heading)]">Search & Filters</h3>
        </div>
        {hasActiveFilters && (
          <button type="button" onClick={onReset}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--primary)]">
            <X size={15} /> Clear Filters
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <div className="relative">
          <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" />
          <input type="text" value={searchTerm}
            onChange={(event) => onSearchChange?.(event.target.value)}
            placeholder="Search order, customer, dress..."
            className={`${inputClass} pl-10`} />
        </div>

        <select value={statusFilter} onChange={(event) => onStatusChange?.(event.target.value)} className={selectClass}>
          <option value="All">All Order Statuses</option>
          {["Pending", "Confirmed", "Processing", "Shipped", "Delivered", "Completed", "Cancelled", "Returned"].map(value => <option key={value}>{value}</option>)}
        </select>

        <select value={paymentFilter} onChange={(event) => onPaymentChange?.(event.target.value)} className={selectClass}>
          <option value="All">All Payment Statuses</option>
          {["Pending", "Paid", "Partial", "Failed", "Refunded"].map(value => <option key={value}>{value}</option>)}
        </select>

        <div>
          <label className="mb-1 block text-xs text-[var(--text-secondary)]">Order Date From</label>
          <input type="date" value={dateFrom} onChange={e => onDateFromChange?.(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className="mb-1 block text-xs text-[var(--text-secondary)]">Order Date To</label>
          <input type="date" value={dateTo} onChange={e => onDateToChange?.(e.target.value)} className={inputClass} />
        </div>

        <select value={customerFilter} onChange={e => onCustomerChange?.(e.target.value)} className={selectClass}>
          <option value="All">All Customers</option>
          {customers.map(customer => <option key={customer} value={customer}>{customer}</option>)}
        </select>

        <select value={categoryFilter} onChange={e => onCategoryChange?.(e.target.value)} className={selectClass}>
          <option value="All">All Dress Categories</option>
          {categories.map(category => <option key={category} value={category}>{category}</option>)}
        </select>

        <input type="number" min="0" value={minAmount}
          onChange={e => onMinAmountChange?.(e.target.value)}
          placeholder="Minimum amount ($)" className={inputClass} />

        <input type="number" min="0" value={maxAmount}
          onChange={e => onMaxAmountChange?.(e.target.value)}
          placeholder="Maximum amount ($)" className={inputClass} />

        <select value={methodFilter} onChange={e => onMethodChange?.(e.target.value)} className={selectClass}>
          <option value="All">All Payment Methods</option>
          {["Cash", "Bank Transfer", "Card", "Online"].map(value => <option key={value}>{value}</option>)}
        </select>
      </div>
    </section>
  );
};

export default OrderFilters;
