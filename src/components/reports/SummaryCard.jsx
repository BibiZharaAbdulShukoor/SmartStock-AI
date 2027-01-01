import {
  ArrowUpRight,
  ShoppingBag,
  ShoppingCart,
  Users,
  CalendarDays,
} from "lucide-react";

const icons = {
  sales: ShoppingBag,
  orders: ShoppingCart,
  rentals: CalendarDays,
  customers: Users,
};

export default function SummaryCard({ item }) {
  const Icon = icons[item.icon] || ShoppingBag;

  return (
    <article
      className="
        group relative isolate min-h-[155px] overflow-hidden
        rounded-2xl border border-[var(--border)]
        bg-[var(--surface)] p-5
        shadow-[var(--shadow)]
        transition-all duration-500 ease-out
        hover:-translate-y-1.5
        hover:border-[var(--primary)]
        hover:shadow-[0_12px_30px_rgba(95,111,92,0.13)]
        animate-[summaryCardEnter_0.65s_ease-out_both]
      "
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
      <div className="relative z-10">
        <div className="flex items-start justify-between gap-3">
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
            <Icon size={24} strokeWidth={1.8} />
          </div>

          <span
            className="
            flex items-center gap-1 rounded-full
            border border-[var(--border)]
            bg-[var(--light-beige)]
            px-2.5 py-1 text-xs font-semibold
            text-[var(--primary)]
          "
          >
            <ArrowUpRight size={13} />
            {item.growth}
          </span>
        </div>

        <p className="mt-4 text-sm font-medium text-[var(--text-secondary)]">
          {item.title}
        </p>

        <p className="mt-1 font-serif text-3xl font-bold tracking-tight text-[var(--heading)]">
          {item.value}
        </p>

        <p className="mt-2 text-xs font-medium text-[var(--primary)]">
          {item.note}
        </p>
      </div>

      <style>{`
        @keyframes summaryCardEnter {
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
    </article>
  );
}
