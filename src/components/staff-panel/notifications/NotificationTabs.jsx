const tabs = [
  { id: "all", label: "All" },
  { id: "unread", label: "Unread" },
  { id: "task", label: "Tasks" },
  { id: "rental", label: "Rentals" },
  { id: "info", label: "General" },
];

export default function NotificationTabs({ active, onChange, notifications = [] }) {
  const getCount = (id) => {
    if (id === "all") return notifications.length;
    if (id === "unread") return notifications.filter((item) => !item.read).length;
    return notifications.filter((item) => item.type === id).length;
  };

  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onChange(tab.id)}
          className={`shrink-0 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
            active === tab.id
              ? "bg-[var(--primary)] text-white"
              : "border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:bg-[var(--light-beige)]"
          }`}
        >
          {tab.label}
          <span className="ml-2 opacity-80">{getCount(tab.id)}</span>
        </button>
      ))}
    </div>
  );
}
