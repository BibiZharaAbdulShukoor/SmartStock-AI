import { Settings, Clock3, Star, CreditCard, Wrench, Camera, Pencil, Headphones, Palette, Trash2, Database, CloudUpload, FileText } from "lucide-react";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const Toggle = ({ checked, onChange, label }) => (
  <button type="button" role="switch" aria-checked={checked} aria-label={label} className={`settings-toggle ${checked ? "on" : ""}`} onClick={() => onChange(!checked)}><span /></button>
);
const Field = ({ label, children }) => <label className="settings-field"><span>{label}</span>{children}</label>;
const Card = ({ title, subtitle, icon: Icon, children, className = "" }) => (
  <section className={`card settings-card ${className}`}><div className="settings-card-heading"><Icon size={20}/><div><h3>{title}</h3>{subtitle && <p>{subtitle}</p>}</div></div>{children}</section>
);

export function BusinessHours({ value, onChange }) {
  const update = (day, key, next) => onChange({ ...value, [day]: { ...value[day], [key]: next } });
  return <Card title="Business Hours" subtitle="Set your business working hours." icon={Clock3}>
    <div className="business-hours-list">{days.map(day => {
      const item = value[day] || { enabled: true, open: "09:00 AM", close: "09:00 PM" };
      return <div className="business-hours-row" key={day}>
        <span className="business-day">{day}</span>
        <Toggle checked={item.enabled} label={`${day} open`} onChange={v => update(day, "enabled", v)} />
        <select disabled={!item.enabled} value={item.open} onChange={e => update(day, "open", e.target.value)} aria-label={`${day} opening time`}>
          {["08:00 AM","09:00 AM","10:00 AM","11:00 AM","12:00 PM"].map(t => <option key={t}>{t}</option>)}
        </select><span className="time-dash">–</span>
        <select disabled={!item.enabled} value={item.close} onChange={e => update(day, "close", e.target.value)} aria-label={`${day} closing time`}>
          {["05:00 PM","06:00 PM","07:00 PM","08:00 PM","09:00 PM","10:00 PM"].map(t => <option key={t}>{t}</option>)}
        </select>
        {!item.enabled && <small className="closed-label">Closed</small>}
      </div>;
    })}</div>
  </Card>;
}

export function FeatureSettings({ value, onChange }) {
  const items = [["onlineBooking","Online Booking"],["rentalService","Rental Service"],["aiAssistant","AI Assistant"],["wishlist","Wishlist"],["newsletter","Newsletter"],["loyaltyProgram","Loyalty Program"]];
  return <Card title="Feature Settings" subtitle="Enable or disable system features." icon={Star}>
    <div className="settings-switch-list">{items.map(([key,label]) => <div className="settings-switch-row" key={key}><span>{label}</span><Toggle checked={!!value[key]} label={label} onChange={v => onChange({ ...value, [key]: v })}/></div>)}</div>
  </Card>;
}

export function PaymentShipping({ value, onChange }) {
  const payments = [["creditCard","Credit Card"],["bankTransfer","Bank Transfer"],["cash","Cash"],["onlinePayment","Online Payment"]];
  const shipping = [["standardDelivery","Standard Delivery"],["expressDelivery","Express Delivery"],["storePickup","Store Pickup"]];
  const toggle = (key, checked) => onChange({ ...value, [key]: checked });
  return <Card title="Payment & Shipping" subtitle="Configure payment and shipping options." icon={CreditCard}>
    <h4 className="settings-subheading">Payment Methods</h4>
    {payments.map(([key,label]) => <label className="settings-check-row" key={key}><input type="checkbox" checked={!!value[key]} onChange={e => toggle(key,e.target.checked)}/>{label}</label>)}
    <div className="settings-inner-divider"/>
    <h4 className="settings-subheading">Shipping Options</h4>
    {shipping.map(([key,label]) => <label className="settings-check-row" key={key}><input type="checkbox" checked={!!value[key]} onChange={e => toggle(key,e.target.checked)}/>{label}</label>)}
  </Card>;
}

export function SystemMaintenance({ onAction, lastBackup }) {
  return <Card title="System Maintenance" subtitle="Manage system operations." icon={Wrench}>
    <div className="maintenance-actions">
      <button type="button" onClick={() => onAction("Clear Cache")}><Trash2 size={16}/>Clear Cache</button>
      <button type="button" onClick={() => onAction("Optimize Database")}><Database size={16}/>Optimize Database</button>
      <button type="button" onClick={() => onAction("Backup Data")}><CloudUpload size={16}/>Backup Data</button>
      <button type="button" onClick={() => onAction("System Logs")}><FileText size={16}/>System Logs</button>
    </div>
    <p className="last-backup">Last Backup: <i/> {lastBackup || "Not available"}</p>
  </Card>;
}

export default function GeneralSettings({ general, onGeneralChange, hours, onHoursChange, features, onFeaturesChange, payment, onPaymentChange, onMaintenance }) {
  const update = (key, value) => onGeneralChange({ ...general, [key]: value });
  return <>
    <div className="settings-two-column">
      <Card title="General Settings" subtitle="Configure basic system settings." icon={Settings}>
        <div className="settings-fields">
          <Field label="Site Name"><input value={general.siteName} onChange={e => update("siteName",e.target.value)}/></Field>
          <Field label="Site Tagline"><input value={general.siteTagline} onChange={e => update("siteTagline",e.target.value)}/></Field>
          <Field label="Default Currency"><select value={general.currency} onChange={e => update("currency",e.target.value)}>{["USD ($)","AFN (؋)","EUR (€)","INR (₹)","PKR (₨)"].map(x=><option key={x}>{x}</option>)}</select></Field>
          <Field label="Timezone"><select value={general.timezone} onChange={e => update("timezone",e.target.value)}>{["Asia/Kabul (UTC+4:30)","Asia/Karachi (UTC+5)","Asia/Dubai (UTC+4)","UTC"].map(x=><option key={x}>{x}</option>)}</select></Field>
          <Field label="Date Format"><select value={general.dateFormat} onChange={e => update("dateFormat",e.target.value)}>{["MMM DD, YYYY","DD/MM/YYYY","MM/DD/YYYY","YYYY-MM-DD"].map(x=><option key={x}>{x}</option>)}</select></Field>
          <Field label="Auto Logout"><select value={general.autoLogout} onChange={e => update("autoLogout",e.target.value)}>{["15 Minutes","30 Minutes","1 Hour","2 Hours","Never"].map(x=><option key={x}>{x}</option>)}</select></Field>
        </div>
      </Card>
      <BusinessHours value={hours} onChange={onHoursChange}/>
    </div>
    <div className="settings-three-column">
      <FeatureSettings value={features} onChange={onFeaturesChange}/>
      <PaymentShipping value={payment} onChange={onPaymentChange}/>
      <SystemMaintenance onAction={onMaintenance} lastBackup="Dec 05, 2026 · 10:30 AM"/>
    </div>
  </>;
}
