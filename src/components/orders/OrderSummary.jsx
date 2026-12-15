import {
  ShoppingBag,
  CheckCircle2,
  Clock,
  DollarSign,
} from "lucide-react";

// Format revenue as USD
const formatCurrency = (value) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);
};

// Reusable summary card
const SummaryCard = ({ title, value, description, icon: Icon }) => {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-[var(--text-secondary)]">
            {title}
          </p>

          <h3 className="mt-3 text-2xl font-bold text-[var(--heading)]">
            {value}
          </h3>
        </div>

        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--light-beige)] text-[var(--primary)]">
          <Icon size={23} strokeWidth={1.8} />
        </div>
      </div>

      <p className="mt-4 text-xs text-[var(--text-secondary)]">
        {description}
      </p>
    </div>
  );
};

// Order Summary Component
const OrderSummary = ({ statistics }) => {
  const summaryCards = [
    {
      title: "Total Orders",
      value: statistics?.totalOrders ?? 0,
      description: "All registered customer orders",
      icon: ShoppingBag,
    },
    {
      title: "Completed Orders",
      value: statistics?.completedOrders ?? 0,
      description: "Successfully completed orders",
      icon: CheckCircle2,
    },
    {
      title: "Pending Orders",
      value: statistics?.pendingOrders ?? 0,
      description: "Orders waiting for confirmation",
      icon: Clock,
    },
    {
      title: "Total Revenue",
      value: formatCurrency(statistics?.totalRevenue),
      description: "Revenue from paid orders",
      icon: DollarSign,
    },
  ];

  return (
    <section
      aria-label="Order Summary"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {summaryCards.map((card) => (
        <SummaryCard
          key={card.title}
          {...card}
        />
      ))}
    </section>
  );
};

export default OrderSummary;
