import {
  ShoppingBag,
  Search,
  RotateCcw,
  Download,
  ArrowRight,
} from "lucide-react";

// دکمه‌های دسترسی سریع بخش سفارش‌ها
const OrderQuickActions = ({
  onViewAll,
  onTrackOrder,
  onManageReturns,
  onDownloadReport,
}) => {
  const actions = [
    {
      title: "View All Orders",
      description: "Browse all customer orders",
      icon: ShoppingBag,
      onClick: onViewAll,
    },
    {
      title: "Track Order",
      description: "Find an order by its ID",
      icon: Search,
      onClick: onTrackOrder,
    },
    {
      title: "Manage Returns",
      description: "Review customer return requests",
      icon: RotateCcw,
      onClick: onManageReturns,
    },
    {
      title: "Download Report",
      description: "Export orders report",
      icon: Download,
      onClick: onDownloadReport,
    },
  ];

  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
      <div className="mb-5">
        <h3 className="text-base font-semibold text-[var(--heading)]">
          Quick Actions
        </h3>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Quickly access common order management tasks.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <button
              key={action.title}
              type="button"
              onClick={action.onClick}
              className="group flex items-center gap-3 rounded-xl border border-[var(--border)] p-4 text-left transition hover:border-[var(--primary)] hover:bg-[var(--background)]"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--light-beige)] text-[var(--primary)] transition group-hover:bg-[var(--primary)] group-hover:text-white">
                <Icon size={20} />
              </div>

              <div className="min-w-0 flex-1">
                <h4 className="text-sm font-semibold text-[var(--heading)]">
                  {action.title}
                </h4>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  {action.description}
                </p>
              </div>

              <ArrowRight
                size={16}
                className="shrink-0 text-[var(--text-secondary)] transition group-hover:translate-x-1 group-hover:text-[var(--primary)]"
              />
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default OrderQuickActions;
