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
} from "lucide-react";

const initialNotifications = [
  {
    id: 1,
    title: "New Rental Request",
    message: "Sarah Johnson requested a bridal dress rental.",
    time: "5 minutes ago",
    type: "rental",
    unread: true,
  },
  {
    id: 2,
    title: "Low Stock Alert",
    message: "Royal Blue Evening Dress has only 2 items left.",
    time: "20 minutes ago",
    type: "inventory",
    unread: true,
  },
  {
    id: 3,
    title: "Rental Returned",
    message: "White Bridal Gown has been successfully returned.",
    time: "1 hour ago",
    type: "success",
    unread: false,
  },
  {
    id: 4,
    title: "New Product Added",
    message: "Elegant Gold Dress was added to inventory.",
    time: "3 hours ago",
    type: "product",
    unread: false,
  },
];

function NotificationDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState(initialNotifications);

  const unreadCount = notifications.filter((item) => item.unread).length;

  const getIcon = (type) => {
    switch (type) {
      case "rental":
        return <CalendarDays size={18} />;
      case "inventory":
        return <AlertTriangle size={18} />;
      case "success":
        return <Check size={18} />;
      case "product":
        return <Package size={18} />;
      default:
        return <Bell size={18} />;
    }
  };

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, unread: false } : item)),
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((item) => ({ ...item, unread: false })),
    );
  };

  const deleteNotification = (id) => {
    setNotifications((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="relative">
      {/* Notification Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Notifications"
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
              backgroundColor: "var(--primary)",
              borderColor: "var(--surface)",
            }}
          >
            {unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown */}
      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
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
                className="transition-colors"
                style={{ color: "var(--text-secondary)" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "var(--heading)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "var(--text-secondary)";
                }}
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
                  onClick={markAllAsRead}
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
                notifications.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3 border-b p-4 transition-colors duration-300"
                    style={{
                      borderColor: "var(--border)",
                      backgroundColor: item.unread
                        ? "var(--light-beige)"
                        : "var(--surface)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor =
                        "var(--light-beige)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = item.unread
                        ? "var(--light-beige)"
                        : "var(--surface)";
                    }}
                  >
                    <div
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
                      style={{
                        backgroundColor: "var(--light-beige)",
                        color: "var(--primary)",
                      }}
                    >
                      {getIcon(item.type)}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex justify-between gap-2">
                        <h4
                          className="text-sm font-semibold"
                          style={{ color: "var(--heading)" }}
                        >
                          {item.title}
                        </h4>

                        {item.unread && (
                          <span
                            className="mt-1 h-2 w-2 shrink-0 rounded-full"
                            style={{ backgroundColor: "var(--primary)" }}
                          />
                        )}
                      </div>

                      <p
                        className="mt-1 text-xs leading-5"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {item.message}
                      </p>

                      <div className="mt-2 flex items-center justify-between">
                        <span
                          className="text-[11px]"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {item.time}
                        </span>

                        <div className="flex gap-2">
                          {item.unread && (
                            <button
                              type="button"
                              onClick={() => markAsRead(item.id)}
                              title="Mark as read"
                              style={{ color: "var(--primary)" }}
                              className="transition-colors"
                            >
                              <Check size={15} />
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => deleteNotification(item.id)}
                            title="Delete"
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
                  window.location.href = "/admin/notifications";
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
