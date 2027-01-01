import { ShoppingBag, CheckCircle2, Clock, DollarSign } from "lucide-react";

// Format revenue as USD
const formatCurrency = (value) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);
};

// Reusable summary card
const SummaryCard = ({ title, value, description, icon: Icon, index = 0 }) => {
  return (
    <div
      className="
        group relative isolate min-h-[155px] overflow-hidden
        rounded-2xl border border-[var(--border)]
        bg-[var(--surface)] p-5
        shadow-[var(--shadow)]
        transition-all duration-500 ease-out
        hover:-translate-y-1.5
        hover:border-[var(--primary)]
        hover:shadow-[0_12px_30px_rgba(95,111,92,0.13)]
        animate-[orderCardEnter_0.65s_ease-out_both]
      "
      style={{
        animationDelay: `${index * 100}ms`,
      }}
    >
      {/* Decorative Waves */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-0 h-[65px] overflow-hidden">
        <svg
          className="absolute bottom-0 h-full w-[200%] transition-transform duration-700 group-hover:-translate-x-5"
          viewBox="0 0 600 100"
          preserveAspectRatio="none"
        >
          <path
            d="M0 55 C100 20 150 85 250 50 C350 15 450 75 600 35 L600 100 L0 100Z"
            fill="var(--primary)"
            opacity="0.07"
          />

          <path
            d="M0 70 C120 35 180 95 300 60 C420 25 500 80 600 50 L600 100 L0 100Z"
            fill="var(--primary)"
            opacity="0.09"
          />

          <path
            d="M0 85 C100 60 200 95 300 75 C400 55 500 90 600 70 L600 100 L0 100Z"
            fill="var(--primary)"
            opacity="0.13"
          />
        </svg>
      </div>

      {/* Card Content */}
      <div className="relative z-10 flex h-full flex-col justify-between">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-[var(--text-secondary)]">
              {title}
            </p>

            <h3 className="mt-2 font-serif text-3xl font-bold text-[var(--heading)]">
              {value}
            </h3>
          </div>

          <div
            className="
              flex h-12 w-12 shrink-0 items-center justify-center
              rounded-2xl bg-[var(--light-beige)]
              text-[var(--primary)]
              transition-all duration-500
              group-hover:-translate-y-1
              group-hover:rotate-6
              group-hover:scale-110
            "
          >
            <Icon size={25} strokeWidth={1.8} />
          </div>
        </div>

        <p className="mt-5 flex items-center gap-2 text-xs font-medium text-[var(--primary)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--primary)]" />
          {description}
        </p>
      </div>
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
      {summaryCards.map((card, index) => (
        <SummaryCard key={card.title} {...card} index={index} />
      ))}

      <style>{`
        @keyframes orderCardEnter {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .group {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
};

export default OrderSummary;
