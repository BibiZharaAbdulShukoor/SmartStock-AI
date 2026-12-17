import { ShieldCheck, KeyRound, Smartphone, History, LockKeyhole } from "lucide-react";
export default function SecuritySettings({ value, onChange, onChangePassword }) {
  return <section className="card settings-card settings-tab-panel"><div className="settings-card-heading"><ShieldCheck size={21}/><div><h3>Security Settings</h3><p>Manage account protection and access preferences.</p></div></div>
    <div className="security-item"><KeyRound/><span><b>Change Password</b><small>Update your administrator password regularly.</small></span><button type="button" className="outline-action" onClick={onChangePassword}>Change Password</button></div>
    <label className="security-item"><Smartphone/><span><b>Two-Factor Authentication</b><small>Add an extra verification step when signing in.</small></span><input type="checkbox" checked={!!value.twoFactor} onChange={e=>onChange({...value,twoFactor:e.target.checked})}/></label>
    <div className="security-item"><History/><span><b>Active Sessions</b><small>Review devices currently signed in to your account.</small></span><button type="button" className="outline-action" onClick={()=>onChange({...value,showSessions:!value.showSessions})}>View Sessions</button></div>
    {value.showSessions && <div className="inline-info">Current session · This device · Active now</div>}
    <div className="security-item"><LockKeyhole/><span><b>Session Timeout</b><small>Automatically end inactive sessions.</small></span><select value={value.timeout || "30 Minutes"} onChange={e=>onChange({...value,timeout:e.target.value})}><option>15 Minutes</option><option>30 Minutes</option><option>1 Hour</option><option>2 Hours</option></select></div>
    <label className="security-item"><ShieldCheck/><span><b>Login History</b><small>Keep a record of administrator login activity.</small></span><input type="checkbox" checked={!!value.loginHistory} onChange={e=>onChange({...value,loginHistory:e.target.checked})}/></label>
  </section>;
}
