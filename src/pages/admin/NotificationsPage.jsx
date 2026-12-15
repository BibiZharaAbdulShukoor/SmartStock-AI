import { useState } from "react";

import useNotifications from "../../hooks/useNotifications";

import NotificationHeader from "../../components/notifications/NotificationHeader";
import NotificationSummary from "../../components/notifications/NotificationSummary";
import NotificationTabs from "../../components/notifications/NotificationTabs";
import NotificationList from "../../components/notifications/NotificationList";
import NotificationFilters from "../../components/notifications/NotificationFilters";
import NotificationQuickActions from "../../components/notifications/NotificationQuickActions";
import NotificationPagination from "../../components/notifications/NotificationPagination";
import ConfirmModal from "../../components/notifications/ConfirmModal";

export default function NotificationsPage() {
  const n = useNotifications();

  const [modal, setModal] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const reset = () => {
    n.setStatus("all");
    n.setPriority("all");
    n.setRange("7");
    n.setTab("all");
    n.setPage(1);
  };

  return (
    <div className="space-y-5 p-4 sm:p-6">
      {/* Header */}
      <NotificationHeader onMarkAll={n.markAllRead} />

      {/* Summary Cards */}

      <NotificationSummary notifications={n.notifications} />

      <div className="grid grid-cols-1 items-start gap-4 2xl:grid-cols-[minmax(0,1fr)_310px]">
        {/* Notifications List */}
        <section className="card min-w-0 overflow-hidden">
          <div className="flex items-center gap-2 border-b border-[var(--border)] px-4 py-4">
            <span className="text-xl text-[var(--primary)]">●</span>

            <h2 className="text-lg font-semibold">Notifications List</h2>
          </div>

          <NotificationTabs
            active={n.tab}
            onChange={n.setTab}
            notifications={n.notifications}
          />

          <NotificationList
            items={n.pageItems}
            onRead={n.markRead}
            onImportant={n.toggleImportant}
            onDelete={(id) => {
              setDeleteId(id);
              setModal("one");
            }}
          />

          <NotificationPagination
            page={n.page}
            totalPages={n.totalPages}
            perPage={n.perPage}
            setPage={n.setPage}
            setPerPage={n.setPerPage}
            total={n.filtered.length}
          />
        </section>

        {/* Filters and Quick Actions */}
        <aside className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-1">
          <NotificationFilters
            status={n.status}
            setStatus={n.setStatus}
            priority={n.priority}
            setPriority={n.setPriority}
            range={n.range}
            setRange={n.setRange}
            onApply={() => n.setPage(1)}
            onReset={reset}
          />

          <NotificationQuickActions
            onImportant={() => {
              n.setTab("important");
              n.setPage(1);
            }}
            onClear={() => setModal("all")}
          />
        </aside>
      </div>

      {/* Delete One Notification */}
      <ConfirmModal
        open={modal === "one"}
        title="Delete notification?"
        message="This notification will be permanently deleted from LocalStorage."
        onCancel={() => {
          setModal(null);
          setDeleteId(null);
        }}
        onConfirm={() => {
          if (deleteId !== null) {
            n.remove(deleteId);
          }

          setDeleteId(null);
          setModal(null);
        }}
        confirmText="Delete"
      />

      {/* Clear All Notifications */}
      <ConfirmModal
        open={modal === "all"}
        title="Clear all notifications?"
        message="All notifications, including important alerts, will be permanently deleted from LocalStorage."
        onCancel={() => setModal(null)}
        onConfirm={() => {
          n.clearAll();
          setModal(null);
          setDeleteId(null);
        }}
        confirmText="Clear all"
      />
    </div>
  );
}
