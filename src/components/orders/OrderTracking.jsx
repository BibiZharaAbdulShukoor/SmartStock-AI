import {
  Truck,
  MapPin,
  Package,
  CalendarDays,
  Hash,
  Clipboard,
} from "lucide-react";

// Display shipping and tracking information for an order.
const OrderTracking = ({ order }) => {
  if (!order) {
    return (
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-center text-[var(--text-secondary)]">
        Order tracking information is not available.
      </div>
    );
  }

  const tracking = order.tracking || {};

  const trackingNumber =
    order.trackingNumber || tracking.trackingNumber || "";

  const shippingMethod =
    order.shippingMethod || tracking.shippingMethod || "Not specified";

  const estimatedDelivery =
    order.estimatedDelivery || tracking.estimatedDelivery;

  const shippingAddress =
    order.shippingAddress || tracking.shippingAddress || "Not provided";

  const trackingEvents = Array.isArray(order.trackingHistory)
    ? order.trackingHistory
    : Array.isArray(tracking.history)
      ? tracking.history
      : [];

  const handleCopy = async () => {
    if (!trackingNumber) return;

    try {
      await navigator.clipboard.writeText(trackingNumber);
    } catch {
      window.prompt("Copy tracking number:", trackingNumber);
    }
  };

  return (
    <section className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold text-[var(--heading)]">
          Order Tracking
        </h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Shipping and delivery information for this order.
        </p>
      </div>

      {/* Tracking overview */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <TrackingCard
          icon={Hash}
          label="Tracking Number"
          value={trackingNumber || "Not assigned"}
          action={
            trackingNumber ? (
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--primary)] hover:underline"
              >
                <Clipboard size={14} />
                Copy
              </button>
            ) : null
          }
        />

        <TrackingCard
          icon={Truck}
          label="Shipping Method"
          value={shippingMethod}
        />

        <TrackingCard
          icon={CalendarDays}
          label="Estimated Delivery"
          value={formatDate(estimatedDelivery)}
        />

        <TrackingCard
          icon={Package}
          label="Current Order Status"
          value={order.orderStatus || "Pending"}
        />
      </div>

      {/* Delivery address */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
        <h3 className="mb-3 flex items-center gap-2 font-semibold text-[var(--heading)]">
          <MapPin size={18} className="text-[var(--primary)]" />
          Delivery Address
        </h3>

        <p className="whitespace-pre-line text-sm text-[var(--text-secondary)]">
          {shippingAddress}
        </p>
      </div>

      {/* Tracking history */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
        <h3 className="mb-5 flex items-center gap-2 font-semibold text-[var(--heading)]">
          <Truck size={18} className="text-[var(--primary)]" />
          Tracking History
        </h3>

        {trackingEvents.length > 0 ? (
          <div className="space-y-5">
            {trackingEvents.map((event, index) => (
              <div
                key={event.id || index}
                className="flex gap-3"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--light-beige)] text-[var(--primary)]">
                  <Package size={16} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[var(--heading)]">
                    {event.status || event.title || "Tracking Update"}
                  </p>

                  {event.note && (
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
                      {event.note}
                    </p>
                  )}

                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {formatDate(event.date || event.timestamp)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="rounded-xl bg-[var(--background)] p-4 text-sm text-[var(--text-secondary)]">
            No tracking updates have been recorded yet.
          </p>
        )}
      </div>
    </section>
  );
};

// Reusable tracking information card.
const TrackingCard = ({ icon: Icon, label, value, action }) => (
  <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-2 text-[var(--text-secondary)]">
        <Icon size={18} />
        <span className="text-sm">{label}</span>
      </div>
      {action}
    </div>

    <p className="mt-3 break-words text-base font-semibold text-[var(--heading)]">
      {value}
    </p>
  </div>
);

// Format date safely.
const formatDate = (value) => {
  if (!value) return "Not provided";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Not provided";

  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

export default OrderTracking;


