import { Package, CheckCircle2, AlertTriangle } from "lucide-react";

function InventorySummary({ inventory = {} }) {
  const available = Number(inventory.available) || 0;
  const unavailable = Number(inventory.unavailable) || 0;
  const total = Number(inventory.total) || 0;

  const items = [
    {
      title: "Available",
      value: available,
      color: "var(--primary)",
      icon: CheckCircle2,
      iconColor: "var(--primary)",
    },
    {
      title: "Unavailable",
      value: unavailable,
      color: "var(--soft-gold)",
      icon: AlertTriangle,
      iconColor: "var(--text-secondary)",
    },
  ];

  return (
    <div
      className="h-full w-full rounded-2xl border p-4 shadow-sm transition-colors duration-300 sm:p-5"
      style={{
        backgroundColor: "var(--surface)",
        borderColor: "var(--border)",
        boxShadow: "var(--shadow)",
      }}
    >
      <div className="flex items-center gap-2">
        <div
          className="rounded-lg p-2"
          style={{
            backgroundColor: "var(--light-beige)",
            color: "var(--primary)",
          }}
        >
          <Package size={20} />
        </div>

        <h2 className="text-lg font-bold" style={{ color: "var(--heading)" }}>
          Inventory Summary
        </h2>
      </div>

      <p className="mt-2 text-sm" style={{ color: "var(--text-secondary)" }}>
        Current inventory distribution
      </p>

      <div className="mt-7">
        <div
          className="flex h-4 overflow-hidden rounded-full"
          style={{ backgroundColor: "var(--light-beige)" }}
        >
          {items.map((item) => (
            <div
              key={item.title}
              style={{
                width: `${Math.min(100, Math.max(0, item.value))}%`,
                backgroundColor: item.color,
              }}
              className="transition-all duration-500"
            />
          ))}
        </div>
      </div>

      <div className="mt-7 space-y-5">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <Icon size={19} style={{ color: item.iconColor }} />

                <span
                  className="text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {item.title}
                </span>
              </div>

              <span
                className="text-sm font-bold"
                style={{ color: "var(--heading)" }}
              >
                {item.value.toFixed(1)}%
              </span>
            </div>
          );
        })}
      </div>

      <div
        className="mt-7 rounded-xl border p-4 transition-colors duration-300"
        style={{
          backgroundColor: "var(--light-beige)",
          borderColor: "var(--border)",
        }}
      >
        <p
          className="text-sm font-semibold"
          style={{ color: "var(--primary)" }}
        >
          Total Inventory
        </p>

        <p
          className="mt-1 text-2xl font-bold"
          style={{ color: "var(--heading)" }}
        >
          {total.toLocaleString()}
        </p>

        <p className="mt-1 text-xs" style={{ color: "var(--text-secondary)" }}>
          Total dress quantities recorded in your store
        </p>
      </div>
    </div>
  );
}

export default InventorySummary;

