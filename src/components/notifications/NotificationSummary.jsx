import { Bell, Mail, Star, CalendarDays } from "lucide-react";

const cards = [
  { key: "total", label: "Total Notifications", icon: Bell, tone: "sage" },
  { key: "unread", label: "Unread", icon: Mail, tone: "peach" },
  { key: "important", label: "Important", icon: Star, tone: "gold" },
  { key: "today", label: "Today", icon: CalendarDays, tone: "sage" },
];

export default function NotificationSummary({ notifications }) {
  const today = new Date().toDateString();

  const values = {
    total: notifications.length,
    unread: notifications.filter((n) => !n.read).length,
    important: notifications.filter((n) => n.important).length,
    today: notifications.filter(
      (n) => new Date(n.createdAt).toDateString() === today,
    ).length,
  };

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map(({ key, label, icon: Icon }) => (
        <div key={key} className="card flex min-w-0 items-center gap-4 p-4">
          <div className="shrink-0 rounded-full bg-[var(--light-beige)] p-4 text-[var(--primary)]">
            <Icon size={27} />
          </div>

          <div className="min-w-0">
            <p className="text-sm text-[var(--text-secondary)]">{label}</p>

            <p className="text-3xl font-semibold text-[var(--heading)]">
              {values[key]}
            </p>

            <p className="text-xs text-[var(--primary)]">Live count</p>
          </div>
        </div>
      ))}
    </div>
  );
}
