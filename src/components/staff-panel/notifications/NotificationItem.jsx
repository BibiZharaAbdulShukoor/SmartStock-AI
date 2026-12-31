import { Bell, ClipboardList, CalendarDays, Info, Check } from "lucide-react";

const icons = {
  task: ClipboardList,
  rental: CalendarDays,
  info: Info,
};

export default function NotificationItem({ notification, onMarkRead }) {
  const Icon = icons[notification.type] || Bell;

  return (
    <article
      className={`flex items-start gap-3 p-4 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-md sm:gap-4 sm:p-5 ${
        notification.read ? "bg-[var(--surface)]" : "bg-[var(--light-beige)]/40"
      }`}
    >
      <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-[var(--light-beige)] text-[var(--primary)]">
        <Icon size={20} />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-sm font-semibold text-[var(--heading)]">
            {notification.title}
          </h3>
          {!notification.read && (
            <span className="rounded-full bg-[var(--primary)]/10 px-2 py-0.5 text-[10px] font-bold text-[var(--primary)]">
              NEW
            </span>
          )}
        </div>

        <p className="mt-1.5 text-sm leading-6 text-[var(--text-secondary)]">
          {notification.message}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-3">
          <span className="text-xs text-[var(--text-secondary)]">
            {notification.time}
          </span>
          <span className="rounded-full border border-[var(--border)] px-2.5 py-1 text-[10px] font-semibold capitalize text-[var(--text-secondary)]">
            {notification.type}
          </span>
        </div>
      </div>

      {!notification.read && (
        <button
          type="button"
          onClick={() => onMarkRead(notification.id)}
          title="Mark as read"
          aria-label={`Mark ${notification.title} as read`}
          className="flex shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-2 text-xs font-semibold text-[var(--primary)] transition hover:bg-[var(--light-beige)]"
        >
          <Check size={15} />
          <span className="hidden sm:inline">Mark read</span>
        </button>
      )}
    </article>
  );
}

