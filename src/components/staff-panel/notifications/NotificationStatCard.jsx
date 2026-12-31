import { Bell, Mail, CheckCircle2 } from "lucide-react";

const icons = {
  total: Bell,
  unread: Mail,
  read: CheckCircle2,
};

export default function NotificationStatCard({ title, value, type }) {
  const Icon = icons[type] || Bell;

  return (
    <div className="card flex min-w-0 items-center gap-4 p-5 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[var(--primary)]/30 hover:shadow-lg motion-reduce:transition-none">
      <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#e9ede5] text-[#5f6f5c]">
        <Icon size={23} />
      </div>
      <div className="min-w-0">
        <p className="text-sm text-[var(--text-secondary)]">{title}</p>
        <p className="mt-1 text-2xl font-bold text-[var(--heading)]">{value}</p>
      </div>
    </div>
  );
}

