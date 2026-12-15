import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { NOTIFICATION_EVENT } from "../services/notificationEvents";

const NotificationContext = createContext(null);

const NOTIFICATIONS_KEY = "smartstock_notifications";
const SETTINGS_KEY = "smartstock_notification_settings";

const defaultSettings = {
  orders: true,
  inventory: true,
  rentals: true,
  customers: true,
  staff: true,
  system: true,
  email: false,
  sound: false,
  threshold: 5,
};

const readStorage = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);

    if (saved === null) return fallback;

    const parsed = JSON.parse(saved);

    return parsed;
  } catch (error) {
    console.error(`Error reading ${key}:`, error);
    return fallback;
  }
};

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState(() =>
    readStorage(NOTIFICATIONS_KEY, []),
  );

  const [settings, setSettings] = useState(() =>
    readStorage(SETTINGS_KEY, defaultSettings),
  );

  // Save notifications
  useEffect(() => {
    try {
      localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(notifications));
    } catch (error) {
      console.error("Error saving notifications:", error);
    }
  }, [notifications]);

  // Save settings
  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch (error) {
      console.error("Error saving notification settings:", error);
    }
  }, [settings]);

  // Add notification
  const addNotification = useCallback(
    (item) => {
      const type = item.type || "other";

      const settingsMap = {
        order: settings.orders,
        rental: settings.rentals,
        inventory: settings.inventory,
        customer: settings.customers,
        other: settings.customers,
        staff: settings.staff,
        system: settings.system,
      };

      if (settingsMap[type] === false) return;

      const notification = {
        id:
          typeof crypto !== "undefined" &&
          typeof crypto.randomUUID === "function"
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random()}`,

        sourceId: item.sourceId || null,
        type,
        priority: item.priority || "info",
        title: item.title || "New Notification",
        description: item.description || "",
        createdAt: item.createdAt || new Date().toISOString(),
        read: item.read ?? false,
        important: item.important ?? item.priority === "important",
        target: item.target || "/admin/notifications",
        icon: item.icon || "bell",
      };

      setNotifications((previous) => {
        // Prevent duplicate notifications for the same source
        if (
          notification.sourceId &&
          previous.some(
            (existing) => existing.sourceId === notification.sourceId,
          )
        ) {
          return previous;
        }

        return [notification, ...previous];
      });
    },
    [settings],
  );

  // Listen for notification events
  useEffect(() => {
    const handler = (event) => {
      addNotification(event.detail || {});
    };

    window.addEventListener(NOTIFICATION_EVENT, handler);

    return () => {
      window.removeEventListener(NOTIFICATION_EVENT, handler);
    };
  }, [addNotification]);

  const markRead = useCallback((id) => {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id ? { ...notification, read: true } : notification,
      ),
    );
  }, []);

  const markAllRead = useCallback(() => {
    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        read: true,
      })),
    );
  }, []);

  const toggleImportant = useCallback((id) => {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id
          ? {
              ...notification,
              important: !notification.important,
            }
          : notification,
      ),
    );
  }, []);

  const remove = useCallback((id) => {
    setNotifications((previous) =>
      previous.filter((notification) => notification.id !== id),
    );
  }, []);

  const clearAll = useCallback(() => {
    setNotifications([]);
  }, []);

  const updateSettings = useCallback((patch) => {
    setSettings((previous) => ({
      ...previous,
      ...patch,
    }));
  }, []);

  const value = useMemo(
    () => ({
      notifications,
      settings,
      addNotification,
      markRead,
      markAllRead,
      toggleImportant,
      remove,
      clearAll,
      updateSettings,
    }),
    [
      notifications,
      settings,
      addNotification,
      markRead,
      markAllRead,
      toggleImportant,
      remove,
      clearAll,
      updateSettings,
    ],
  );

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotificationContext() {
  const context = useContext(NotificationContext);

  if (!context) {
    throw new Error(
      "useNotificationContext must be used inside NotificationProvider",
    );
  }

  return context;
}
