/*import { Package, CheckCircle2, CalendarCheck } from "lucide-react";

function InventorySummary({ inventory }) {
  const items = [
    {
      title: "Available",
      value: inventory.available,
      color: "bg-[#0CA0C7]",
      icon: CheckCircle2,
      iconColor: "text-[#0CA0C7]",
    },
    {
      title: "Rented / Unavailable",
      value: inventory.rented,
      color: "bg-orange-400",
      icon: CalendarCheck,
      iconColor: "text-orange-500",
    },
  ];

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center gap-2">
        <div className="rounded-lg bg-sky-50 p-2 text-[#0CA0C7]">
          <Package size={20} />
        </div>

        <h2 className="text-lg font-bold text-[#111827]">Inventory Summary</h2>
      </div>

      <p className="mt-2 text-sm text-gray-500">
        Current inventory distribution
      </p>

      <div className="mt-7">
        <div className="flex h-4 overflow-hidden rounded-full bg-gray-100">
          {items.map((item) => (
            <div
              key={item.title}
              style={{ width: `${item.value}%` }}
              className={`${item.color} transition-all duration-500`}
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
                <Icon size={19} className={item.iconColor} />

                <span className="text-sm text-gray-600">{item.title}</span>
              </div>

              <span className="text-sm font-bold text-[#111827]">
                {item.value}%
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-7 rounded-xl bg-[#EFFAFF] p-4">
        <p className="text-sm font-semibold text-[#0CA0C7]">Total Inventory</p>

        <p className="mt-1 text-2xl font-bold text-[#111827]">
          {inventory.total}
        </p>

        <p className="mt-1 text-xs text-gray-500">
          Total dress quantities recorded in your store
        </p>
      </div>
    </div>
  );
}

export default InventorySummary; */
