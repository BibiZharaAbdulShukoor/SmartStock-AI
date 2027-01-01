import { useEffect, useMemo, useState } from "react";
import { Bell, CheckCheck } from "lucide-react";

import {
  getNotifications,
  markAllNotificationsRead,
  markNotificationRead,
} from "../../services/staffService";

import StaffPageHeader from "../../components/staff-panel/common/StaffPageHeader";
import NotificationSummary from "../../components/staff-panel/notifications/NotificationSummary";
import NotificationTabs from "../../components/staff-panel/notifications/NotificationTabs";
import NotificationSearch from "../../components/staff-panel/notifications/NotificationSearch";
import NotificationList from "../../components/staff-panel/notifications/NotificationList";
import NotificationEmptyState from "../../components/staff-panel/notifications/NotificationEmptyState";

export default function MyNotificationsPage() {
  const [rows, setRows] = useState(() => getNotifications());
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");

  const refresh = () => setRows(getNotifications());

  useEffect(() => {
    window.addEventListener("smartstock-staff-updated", refresh);
    return () => window.removeEventListener("smartstock-staff-updated", refresh);
  }, []);

  const unreadCount = rows.filter((item) => !item.read).length;

  const filteredRows = useMemo(() => {
    const query = search.trim().toLowerCase();

    return rows.filter((item) => {
      const matchesSearch =
        !query ||
        item.title?.toLowerCase().includes(query) ||
        item.message?.toLowerCase().includes(query);

      const matchesCategory =
        activeCategory === "all" ||
        (activeCategory === "unread" && !item.read) ||
        (activeCategory !== "unread" && item.type === activeCategory);

      return matchesSearch && matchesCategory;
    });
  }, [rows, search, activeCategory]);

  const handleMarkRead = (id) => {
    markNotificationRead(id);
    refresh();
  };

  const handleMarkAllRead = () => {
    if (unreadCount === 0) return;
    markAllNotificationsRead();
    refresh();
  };

  const clearFilters = () => {
    setSearch("");
    setActiveCategory("all");
  };

  return (
    <div className="space-y-6">
      <StaffPageHeader
        title={
          <span className="inline-flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e9ede5] text-[#5f6f5c]">
              <Bell size={22} />
            </span>
            <span>Notifications</span>
          </span>
        }
        subtitle="Stay informed about your assigned tasks, rentals and work updates."
        action={
          <button
            type="button"
            onClick={handleMarkAllRead}
            disabled={unreadCount === 0}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--heading)] transition hover:bg-[var(--light-beige)] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            <CheckCheck size={16} />
            Mark all as read
          </button>
        }
      />

      <NotificationSummary notifications={rows} />

      <section className="card space-y-4 p-4 sm:p-5">
        <NotificationSearch value={search} onChange={setSearch} />
        <NotificationTabs
          active={activeCategory}
          onChange={setActiveCategory}
          notifications={rows}
        />
      </section>

      <section className="card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-4">
          <div>
            <h2 className="font-bold text-[var(--heading)]">
              Your Notifications
            </h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              {filteredRows.length} notification{filteredRows.length === 1 ? "" : "s"} found
            </p>
          </div>
          <span className="rounded-full bg-[var(--light-beige)] px-3 py-1.5 text-xs font-semibold text-[var(--primary)]">
            {unreadCount} unread
          </span>
        </div>

        {filteredRows.length > 0 ? (
          <NotificationList
            notifications={filteredRows}
            onMarkRead={handleMarkRead}
          />
        ) : (
          <NotificationEmptyState
            search={search}
            onClear={clearFilters}
          />
        )}
      </section>
    </div>
  );
}
