import { useState } from "react";
import {
  Bell,
  Package,
  CalendarDays,
  AlertTriangle,
  Check,
  CheckCheck,
  X,
  ArrowRight,
  UserRound,
  Users,
  Settings,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import useNotifications from "../../hooks/useNotifications";

function getTimeAgo(date) {
  if (!date) return "Recently";

  const timestamp = new Date(date).getTime();

  if (Number.isNaN(timestamp)) return "Recently";

  const seconds = Math.floor((Date.now() - timestamp) / 1000);

  if (seconds < 60) return "Just now";

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} min ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours > 1 ? "s" : ""} ago`;

  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} day${days > 1 ? "s" : ""} ago`;

  return new Date(date).toLocaleDateString();
}

function NotificationDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  // Shared Notification Context
  const {
    notifications = [],
    markRead,
    markAllRead,
    remove,
  } = useNotifications();

  const unreadCount = notifications.filter((item) => !item.read).length;

  const getIcon = (type) => {
    switch (type) {
      case "rental":
        return <CalendarDays size={18} />;

      case "inventory":
        return <AlertTriangle size={18} />;

      case "order":
        return <Package size={18} />;

      case "customer":
        return <UserRound size={18} />;

      case "staff":
        return <Users size={18} />;

      case "system":
        return <Settings size={18} />;

      default:
        return <Bell size={18} />;
    }
  };

  const handleNotificationClick = (item) => {
    if (!item.read) {
      markRead(item.id);
    }

    setIsOpen(false);

    if (item.target) {
      navigate(item.target);
    } else {
      navigate("/admin/notifications");
    }
  };

  const handleMarkAllRead = () => {
    markAllRead();
  };

  const handleDelete = (event, id) => {
    event.stopPropagation();
    remove(id);
  };

  return (
    <div className="relative">
      {/* Notification Button */}
      <button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={`Notifications, ${unreadCount} unread`}
        aria-expanded={isOpen}
        className="relative flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300"
        style={{
          backgroundColor: "var(--surface)",
          borderColor: "var(--border)",
          color: "var(--primary)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "var(--light-beige)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "var(--surface)";
        }}
      >
        <Bell size={20} />

        {unreadCount > 0 && (
          <span
            className="absolute -right-1 -top-1 flex min-h-5 min-w-5 items-center justify-center rounded-full border-2 px-1 text-[10px] font-bold text-white"
            style={{
              backgroundColor: "#D94B4B",
              borderColor: "var(--surface)",
            }}
          >
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown */}
      {isOpen && (
        <>
          {/* Close on outside click */}
          <button
            type="button"
            aria-label="Close notifications"
            className="fixed inset-0 z-40 cursor-default"
            onClick={() => setIsOpen(false)}
          />

          <div
            className="absolute right-0 top-14 z-50 w-[340px] max-w-[calc(100vw-24px)] overflow-hidden rounded-2xl border shadow-xl transition-colors duration-300"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border)",
              boxShadow: "var(--shadow)",
            }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between border-b p-4"
              style={{ borderColor: "var(--border)" }}
            >
              <div>
                <h3 className="font-bold" style={{ color: "var(--heading)" }}>
                  Notifications
                </h3>

                <p
                  className="mt-1 text-xs"
                  style={{ color: "var(--text-secondary)" }}
                >
                  You have {unreadCount} unread notifications
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close"
                className="transition-colors"
                style={{ color: "var(--text-secondary)" }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Mark All */}
            {unreadCount > 0 && (
              <div
                className="border-b px-4 py-2"
                style={{ borderColor: "var(--border)" }}
              >
                <button
                  type="button"
                  onClick={handleMarkAllRead}
                  className="flex items-center gap-2 text-xs font-semibold transition-colors"
                  style={{ color: "var(--primary)" }}
                >
                  <CheckCheck size={15} />
                  Mark all as read
                </button>
              </div>
            )}

            {/* Notifications List */}
            <div className="max-h-[380px] overflow-y-auto">
              {notifications.length > 0 ? (
                notifications.slice(0, 10).map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3 border-b p-4 transition-colors duration-300"
                    style={{
                      borderColor: "var(--border)",
                      backgroundColor: item.read
                        ? "var(--surface)"
                        : "var(--light-beige)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor =
                        "var(--light-beige)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = item.read
                        ? "var(--surface)"
                        : "var(--light-beige)";
                    }}
                  >
                    {/* Icon */}
                    <div
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
                      style={{
                        backgroundColor: "var(--light-beige)",
                        color: "var(--primary)",
                      }}
                    >
                      {getIcon(item.type)}
                    </div>

                    {/* Content */}
                    <div className="min-w-0 flex-1">
                      <button
                        type="button"
                        onClick={() => handleNotificationClick(item)}
                        className="block w-full text-left"
                      >
                        <div className="flex justify-between gap-2">
                          <h4
                            className="text-sm font-semibold"
                            style={{ color: "var(--heading)" }}
                          >
                            {item.title}
                          </h4>

                          {!item.read && (
                            <span
                              className="mt-1 h-2 w-2 shrink-0 rounded-full"
                              style={{
                                backgroundColor: "var(--primary)",
                              }}
                            />
                          )}
                        </div>

                        <p
                          className="mt-1 text-xs leading-5"
                          style={{
                            color: "var(--text-secondary)",
                          }}
                        >
                          {item.description}
                        </p>
                      </button>

                      <div className="mt-2 flex items-center justify-between">
                        <span
                          className="text-[11px]"
                          style={{
                            color: "var(--text-secondary)",
                          }}
                        >
                          {getTimeAgo(item.createdAt)}
                        </span>

                        <div className="flex gap-2">
                          {!item.read && (
                            <button
                              type="button"
                              onClick={() => markRead(item.id)}
                              title="Mark as read"
                              aria-label="Mark as read"
                              style={{ color: "var(--primary)" }}
                              className="transition-colors"
                            >
                              <Check size={15} />
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={(event) => handleDelete(event, item.id)}
                            title="Delete notification"
                            aria-label="Delete notification"
                            className="text-red-400 transition-colors hover:text-red-500"
                          >
                            <X size={15} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-10 text-center">
                  <Bell
                    size={30}
                    className="mx-auto mb-2"
                    style={{ color: "var(--primary)" }}
                  />

                  <p
                    className="text-sm font-medium"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    No notifications yet
                  </p>

                  <p
                    className="mt-1 text-xs"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    New notifications will appear here.
                  </p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div
              className="border-t p-3 text-center"
              style={{ borderColor: "var(--border)" }}
            >
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  navigate("/admin/notifications");
                }}
                className="inline-flex items-center gap-2 text-sm font-semibold transition-colors"
                style={{ color: "var(--primary)" }}
              >
                View All Notifications
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default NotificationDropdown;
