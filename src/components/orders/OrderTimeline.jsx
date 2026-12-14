import {
  Check,
  ShoppingBag,
  ClipboardCheck,
  Package,
  Truck,
  Home,
} from "lucide-react";

// Timeline showing the progress of a customer purchase order.
const OrderTimeline = ({ order }) => {
  const steps = [
    {
      status: "Pending",
      title: "Order Placed",
      description: "The customer order has been created.",
      icon: ShoppingBag,
    },
    {
      status: "Confirmed",
      title: "Order Confirmed",
      description: "The order has been confirmed.",
      icon: ClipboardCheck,
    },
    {
      status: "Processing",
      title: "Processing",
      description: "The dress is being prepared.",
      icon: Package,
    },
    {
      status: "Shipped",
      title: "Shipped",
      description: "The order is on its way.",
      icon: Truck,
    },
    {
      status: "Delivered",
      title: "Delivered",
      description: "The order has reached the customer.",
      icon: Home,
    },
  ];

  const status = order?.orderStatus || "Pending";
  const statusOrder = [
    "Pending",
    "Confirmed",
    "Processing",
    "Shipped",
    "Delivered",
    "Completed",
  ];

  const currentIndex = statusOrder.indexOf(status);
  const isCancelled = status === "Cancelled";
  const isReturned = status === "Returned";

  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-[var(--heading)]">
          Order Timeline
        </h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Track each stage of this order.
        </p>
      </div>

      {(isCancelled || isReturned) && (
        <div className="mb-5 rounded-xl border border-[var(--border)] bg-[var(--background)] p-3">
          <p className="text-sm font-semibold text-[var(--heading)]">
            {isCancelled ? "This order has been cancelled." : "This order has been returned."}
          </p>
        </div>
      )}

      <div className="relative space-y-6">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const completed =
            !isCancelled &&
            !isReturned &&
            currentIndex >= 0 &&
            index <= currentIndex;

          const active =
            !isCancelled &&
            !isReturned &&
            currentIndex === index;

          return (
            <div key={step.title} className="relative flex gap-4">
              {index !== steps.length - 1 && (
                <div
                  className={`absolute left-[17px] top-10 h-[calc(100%+8px)] w-0.5 ${
                    completed && currentIndex > index
                      ? "bg-[var(--primary)]"
                      : "bg-[var(--border)]"
                  }`}
                />
              )}

              <div
                className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                  completed
                    ? "bg-[var(--primary)] text-white"
                    : "border border-[var(--border)] bg-[var(--background)] text-[var(--text-secondary)]"
                }`}
              >
                {completed && !active ? (
                  <Check size={17} />
                ) : (
                  <Icon size={17} />
                )}
              </div>

              <div className="min-w-0 flex-1 pb-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h3
                    className={`text-sm font-semibold ${
                      completed
                        ? "text-[var(--heading)]"
                        : "text-[var(--text-secondary)]"
                    }`}
                  >
                    {step.title}
                  </h3>

                  {active && (
                    <span className="rounded-full bg-[var(--light-beige)] px-2 py-0.5 text-xs font-medium text-[var(--primary)]">
                      Current
                    </span>
                  )}
                </div>

                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {status === "Completed" && (
        <p className="mt-2 rounded-xl bg-[var(--background)] p-3 text-sm font-medium text-[var(--primary)]">
          Order completed successfully.
        </p>
      )}
    </section>
  );
};

export default OrderTimeline;
