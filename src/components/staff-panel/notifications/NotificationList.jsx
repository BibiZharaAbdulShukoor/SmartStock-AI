import NotificationItem from "./NotificationItem";

export default function NotificationList({ notifications, onMarkRead }) {
  return (
    <div className="divide-y divide-[var(--border)]">
      {notifications.map((notification) => (
        <NotificationItem
          key={notification.id}
          notification={notification}
          onMarkRead={onMarkRead}
        />
      ))}
    </div>
  );
}
