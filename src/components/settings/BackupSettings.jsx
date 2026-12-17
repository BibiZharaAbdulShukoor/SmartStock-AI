import { Database, Download, RotateCcw, CalendarClock, ShieldCheck } from "lucide-react";
export default function BackupSettings({ value, onChange, onBackup }) {
  return <section className="card settings-card settings-tab-panel"><div className="settings-card-heading"><Database size={21}/><div><h3>Backup & Recovery</h3><p>Protect your boutique information with regular backups.</p></div></div>
    <div className="backup-status"><ShieldCheck size={24}/><div><b>Backup status</b><small>Last backup: {value.lastBackup || "No backup has been created yet"}</small></div></div>
    <div className="backup-actions"><button className="primary-button" type="button" onClick={()=>onBackup("Create Backup")}><Database size={17}/> Create Backup</button><button type="button" className="outline-action" onClick={()=>onBackup("Download Backup")}><Download size={17}/> Download Backup</button><button type="button" className="outline-action danger-outline" onClick={()=>onBackup("Restore Backup")}><RotateCcw size={17}/> Restore Backup</button></div>
    <div className="backup-schedule"><CalendarClock size={19}/><div><b>Automatic Backup Schedule</b><small>Choose how often your data should be backed up.</small></div><select value={value.schedule || "Weekly"} onChange={e=>onChange({...value,schedule:e.target.value})}><option>Daily</option><option>Weekly</option><option>Monthly</option><option>Off</option></select></div>
    <p className="settings-note">Restoring a backup can replace current information. Always review and confirm before continuing.</p>
  </section>;
}
