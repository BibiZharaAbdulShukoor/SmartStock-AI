import { Zap, ArrowRight } from "lucide-react";

const activities = [
  {
    id: 1,
    title: "New order #ORD-1250 received from Sarah Johnson",
    time: "2 minutes ago",
  },
  {
    id: 2,
    title: 'Product "Elegant Bridal Gown" updated',
    time: "15 minutes ago",
  },
  {
    id: 3,
    title: "New customer registered: Emily Carter",
    time: "1 hour ago",
  },
  {
    id: 4,
    title: "Order #ORD-1249 delivered",
    time: "2 hours ago",
  },
];

function RecentActivity() {
  return (
    <div
      className="h-full rounded-2xl border p-5 shadow-sm transition-colors duration-300"
      style={{
        backgroundColor: "var(--surface)",
        borderColor: "var(--border)",
        boxShadow: "var(--shadow)",
      }}
    >
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Zap
            size={22}
            fill="var(--primary)"
            style={{ color: "var(--primary)" }}
          />

          <h2 className="text-lg font-bold" style={{ color: "var(--heading)" }}>
            Recent Activity
          </h2>
        </div>

        <button
          type="button"
          className="flex items-center gap-1 text-sm font-semibold transition-colors"
          style={{ color: "var(--primary)" }}
        >
          View All
          <ArrowRight size={16} />
        </button>
      </div>

      {/* Activity Timeline */}
      <div className="relative">
        {/* Vertical Line */}
        <div
          className="absolute bottom-3 left-[5px] top-2 w-[2px]"
          style={{ backgroundColor: "var(--soft-gold)" }}
        />

        <div className="space-y-6">
          {activities.map((activity, index) => (
            <div key={activity.id} className="relative flex gap-4">
              {/* Timeline Dot */}
              <div
                className="relative z-10 mt-1.5 h-3 w-3 shrink-0 rounded-full border-2"
                style={{
                  backgroundColor:
                    index === 0 ? "var(--primary)" : "var(--champagne)",
                  borderColor: "var(--surface)",
                }}
              />

              {/* Activity Content */}
              <div className="flex flex-1 items-start justify-between gap-3">
                <p
                  className="text-sm font-medium leading-6"
                  style={{ color: "var(--heading)" }}
                >
                  {activity.title}
                </p>

                <span
                  className="mt-1 whitespace-nowrap text-xs"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {activity.time}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default RecentActivity;
