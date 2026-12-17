import { Bell, Mail } from "lucide-react";
const options = [["orderUpdates","Order updates","Receive notifications when an order is created or updated."],["rentalReminders","Rental reminders","Get alerts about upcoming returns and overdue rentals."],["lowStockAlerts","Low stock alerts","Know when inventory items reach their minimum quantity."],["customerMessages","Customer messages","Be notified when customers contact your boutique."],["systemAnnouncements","System announcements","Receive important product and maintenance announcements."]];
export default function NotificationSettings({ value, onChange }) {
  return <section className="card settings-card settings-tab-panel"><div className="settings-card-heading"><Bell size={21}/><div><h3>Notification Preferences</h3><p>Choose which updates you want to receive.</p></div></div>
    {options.map(([key,title,desc])=><label className="notification-option" key={key}><span><b>{title}</b><small>{desc}</small></span><input type="checkbox" checked={!!value[key]} onChange={e=>onChange({...value,[key]:e.target.checked})}/></label>)}
    <div className="notification-email"><Mail size={18}/><span>Email notifications are sent to your store email address.</span></div>
  </section>;
}
