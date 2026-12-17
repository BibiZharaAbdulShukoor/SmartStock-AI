import { Settings, Store, Palette, Bell, ShieldCheck, Database } from "lucide-react";

const tabs = [
  ["general", "General", Settings],
  ["store", "Store Info", Store],
  ["appearance", "Appearance", Palette],
  ["notifications", "Notifications", Bell],
  ["security", "Security", ShieldCheck],
  ["backup", "Backup", Database],
];

export default function SettingsTabs({ activeTab, onChange }) {
  return (
    <nav className="settings-tabs" aria-label="Settings sections">
      {tabs.map(([id, label, Icon]) => (
        <button key={id} type="button" className={`settings-tab ${activeTab === id ? "active" : ""}`} onClick={() => onChange(id)}>
          <Icon size={17} /><span>{label}</span>
        </button>
      ))}
    </nav>
  );
}
