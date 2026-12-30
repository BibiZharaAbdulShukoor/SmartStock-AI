import { useMemo, useState } from "react";
import { useNotificationContext } from "../context/NotificationContext";

export default function useNotifications() {
  const context = useNotificationContext();

  // Filter states
  const [tab, setTab] = useState("all");
  const [status, setStatus] = useState("all");
  const [priority, setPriority] = useState("all");
  const [range, setRange] = useState("7");

  // Pagination states
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(7);

  // Filter notifications
  const filtered = useMemo(() => {
    return context.notifications.filter((notification) => {
      // Tab filter
      if (tab === "unread" && notification.read) return false;

      if (tab === "important" && !notification.important) {
        return false;
      }

      if (
        ["system", "order", "rental", "customer", "other"].includes(tab) &&
        notification.type !== tab
      ) {
        return false;
      }

      // Read status filter
      if (status === "read" && !notification.read) {
        return false;
      }

      if (status === "unread" && notification.read) {
        return false;
      }

      // Priority filter
      if (priority !== "all" && notification.priority !== priority) {
        return false;
      }

      // Date range filter
      const days =
        range === "today"
          ? 1
          : range === "yesterday"
            ? 2
            : range === "30"
              ? 30
              : range === "all"
                ? 0
                : 7;

      if (days) {
        const createdAt = new Date(notification.createdAt);
        const age = (Date.now() - createdAt.getTime()) / 86400000;

        if (Number.isNaN(age) || age < 0) return false;

        if (range === "yesterday") {
          if (age < 1 || age >= 2) return false;
        } else if (age > days) {
          return false;
        }
      }

      return true;
    });
  }, [context.notifications, tab, status, priority, range]);

  // Pagination
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));

  const pageItems = filtered.slice((page - 1) * perPage, page * perPage);

  // Reset page when filters change
  const setFilter = (setter) => (value) => {
    setter(value);
    setPage(1);
  };

  // Change page size
  const changePerPage = (value) => {
    setPerPage(Number(value));
    setPage(1);
  };

  return {
    // Context functions and data
    ...context,

    // Filter states
    tab,
    setTab: setFilter(setTab),

    status,
    setStatus: setFilter(setStatus),

    priority,
    setPriority: setFilter(setPriority),

    range,
    setRange: setFilter(setRange),

    // Pagination
    page,
    setPage: (value) => {
      setPage(Math.min(Math.max(1, value), totalPages));
    },

    perPage,
    setPerPage: changePerPage,

    totalPages,

    // Filtered notifications
    filtered,
    pageItems,
  };
}
