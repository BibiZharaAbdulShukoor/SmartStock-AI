import { ArrowLeft, Bell, Save } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useNotificationContext } from "../../context/NotificationContext";
import NotificationSettingsForm from "../../components/notifications/NotificationSettingsForm";
export default function NotificationSettingsPage() {
  const { settings, updateSettings } = useNotificationContext();
  const nav = useNavigate();
  return (
    <div className="mx-auto max-w-4xl space-y-5 p-4 sm:p-6">
      <button
        onClick={() => nav("/admin/notifications")}
        className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--primary)]"
      >
        <ArrowLeft size={17} />
        Back to Notifications
      </button>
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-[var(--light-beige)] p-3 text-[var(--primary)]">
          <Bell size={28} />
        </div>
        <div>
          <h1 className="text-3xl font-semibold">Notification Settings</h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Choose which activities should create notifications.
          </p>
        </div>
      </div>
      <NotificationSettingsForm settings={settings} onChange={updateSettings} />
      <div className="flex justify-end">
        <button
          onClick={() => nav("/admin/notifications")}
          className="primary-button inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium"
        >
          <Save size={17} />
          Save Preferences
        </button>
      </div>
      <p className="text-xs text-[var(--text-secondary)]">
        Preferences are held in memory for this UI prototype and reset when the
        page is refreshed.
      </p>
    </div>
  );
}
