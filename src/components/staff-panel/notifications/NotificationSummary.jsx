import NotificationStatCard from "./NotificationStatCard";

export default function NotificationSummary({ notifications = [] }) {
  const unread = notifications.filter((item) => !item.read).length;
  const read = notifications.filter((item) => item.read).length;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <NotificationStatCard title="Total Notifications" value={notifications.length} type="total" />
      <NotificationStatCard title="Unread Notifications" value={unread} type="unread" />
      <NotificationStatCard title="Read Notifications" value={read} type="read" />
    </div>
  );
}
