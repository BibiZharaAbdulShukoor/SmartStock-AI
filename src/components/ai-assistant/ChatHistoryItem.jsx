import { ChevronRight, MessageCircle } from "lucide-react";

export default function ChatHistoryItem({ chat, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`group flex w-full items-center gap-3 px-4 py-4 text-left transition hover:bg-[#FBF0DE] ${
        active ? "bg-[#FBEBD2]" : ""
      }`}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F6E6CB] text-[#B77B27]">
        <MessageCircle size={17} />
      </span>

      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium text-[#392B20]">
          {chat.title}
        </span>

        <span className="mt-1 block text-xs text-[#9B8A78]">{chat.time}</span>
      </span>

      <ChevronRight
        size={18}
        className="shrink-0 text-[#A87936] transition group-hover:translate-x-1"
      />
    </button>
  );
}
