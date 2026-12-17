import {
  BarChart3,
  Package,
  ShoppingBag,
  FileText,
  ChevronRight,
} from "lucide-react";

const questions = [
  {
    icon: BarChart3,
    text: "Analyze this month's sales",
  },
  {
    icon: Package,
    text: "Which dresses are low in stock?",
  },
  {
    icon: ShoppingBag,
    text: "Show top-selling dresses",
  },
  {
    icon: FileText,
    text: "Summarize pending orders",
  },
];

export default function SuggestedQuestions({ onAsk }) {
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      {questions.map(({ icon: Icon, text }) => (
        <button
          key={text}
          onClick={() => onAsk(text)}
          className="flex min-h-[62px] items-center gap-3 rounded-xl border border-[#EADBC6] bg-[#FFFBF5] px-3 py-3 text-left text-sm font-medium text-[#463426] transition hover:border-[#D5A04B] hover:bg-[#FBF0DE]"
        >
          <Icon size={25} className="shrink-0 text-[#C18B39]" />

          <span className="flex-1">{text}</span>

          <ChevronRight size={17} className="text-[#A87936]" />
        </button>
      ))}
    </div>
  );
}
