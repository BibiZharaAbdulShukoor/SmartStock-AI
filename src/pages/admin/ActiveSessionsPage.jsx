import { Monitor, Smartphone, ShieldCheck } from "lucide-react";
import "./Settings.css";

const sessions = [
  { device: "Current browser", detail: "Desktop · Current session", icon: Monitor, status: "Active now" },
  { device: "Mobile device", detail: "Mobile · Previous sign-in", icon: Smartphone, status: "Recently active" },
];

export default function ActiveSessionsPage() {
  return <div className="settings-page">
    <section className="card settings-card settings-tab-panel">
      <div className="settings-card-heading"><ShieldCheck size={21}/><div><h3>Active Sessions</h3><p>Review devices that have accessed your administrator account.</p></div></div>
      {sessions.map(({device,detail,icon:Icon,status})=><div className="security-item" key={device}><Icon/><span><b>{device}</b><small>{detail}</small></span><span className="log-success">{status}</span></div>)}
      <p className="settings-note">Sample frontend data only. Real session listing and sign-out require backend authentication support.</p>
    </section>
  </div>;
}
