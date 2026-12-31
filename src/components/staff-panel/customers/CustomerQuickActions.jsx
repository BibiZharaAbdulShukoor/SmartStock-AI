import { Users, UserPlus, FileBarChart } from "lucide-react";

export default function CustomerQuickActions({ onView, onAdd, onReports }) {
  const actions = [
    { label:"View Customer List", icon:Users, action:onView },
    { label:"Add New Customer", icon:UserPlus, action:onAdd },
    { label:"Customer Reports", icon:FileBarChart, action:onReports },
  ];
  return <section className="rounded-2xl border border-[var(--border)] bg-white p-5"><h2 className="mb-4 font-bold text-[var(--heading)]">Quick Actions</h2><div className="grid gap-3 sm:grid-cols-3">{actions.map(item => <button type="button" key={item.label} onClick={item.action} className="flex items-center gap-3 rounded-xl border border-[#e4e7df] p-4 text-left text-sm font-semibold text-[#465643] transition hover:bg-[#f4f5f0]"><item.icon size={19}/>{item.label}</button>)}</div></section>;
}
