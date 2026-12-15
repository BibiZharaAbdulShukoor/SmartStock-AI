import { ClipboardList, Search } from "lucide-react";
import "./Settings.css";

const entries = [
  { date: "Dec 05, 2026 · 10:30 AM", user: "Admin", action: "Created data backup", status: "Success" },
  { date: "Dec 04, 2026 · 02:15 PM", user: "Admin", action: "Updated store settings", status: "Success" },
  { date: "Dec 03, 2026 · 09:42 AM", user: "Staff", action: "Signed in", status: "Success" },
];

export default function SystemLogsPage() {
  return <div className="settings-page">
    <section className="card settings-card settings-tab-panel">
      <div className="settings-card-heading"><ClipboardList size={21}/><div><h3>System Logs</h3><p>Review recent activity and system events.</p></div></div>
      <div className="settings-search log-search"><Search size={17}/><input placeholder="Search activity..." aria-label="Search activity"/></div>
      <div className="log-table-wrap"><table className="log-table"><thead><tr><th>Date & Time</th><th>User</th><th>Activity</th><th>Status</th></tr></thead><tbody>
        {entries.map((entry,i)=><tr key={i}><td>{entry.date}</td><td>{entry.user}</td><td>{entry.action}</td><td><span className="log-success">{entry.status}</span></td></tr>)}
      </tbody></table></div>
      <p className="settings-note">Sample frontend data only. Connect this page to your backend audit log for real activity.</p>
    </section>
  </div>;
}
