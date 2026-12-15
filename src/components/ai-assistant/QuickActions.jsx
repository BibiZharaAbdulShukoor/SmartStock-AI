import { BarChart3, Package, ClipboardList, Sparkles } from "lucide-react";

const actions = [
  {
    icon: BarChart3,
    label: "Analyze Sales",
    prompt: "Analyze our sales performance for the last 30 days.",
  },
  {
    icon: Package,
    label: "Check Inventory",
    prompt: "Which dresses are low in stock?",
  },
  {
    icon: ClipboardList,
    label: "Review Orders",
    prompt: "Summarize pending orders.",
  },
];

export default function QuickActions({ onAsk }) {
  return (
    <div className="rounded-2xl border border-[#E9DCC9] bg-[#FFFCF7] p-3">
      <h3 className="mb-3 flex items-center gap-2 font-serif font-bold text-[#3B2B20]">
        <Sparkles size={18} className="text-[#C18B39]" />
        Quick Actions
      </h3>

      <div className="space-y-2">
        {actions.map(({ icon: Icon, label, prompt }) => (
          <button
            key={label}
            onClick={() => onAsk(prompt)}
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-[#E8D9C5] bg-[#FFFBF5] px-3 py-2 text-sm font-medium text-[#463426] transition hover:bg-[#F8EBD7]"
          >
            <Icon size={19} className="text-[#C18B39]" />
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
