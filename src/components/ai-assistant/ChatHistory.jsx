import { Clock3, Trash2 } from "lucide-react";
import ChatHistoryItem from "./ChatHistoryItem";

export default function ChatHistory({ chats, activeId, onSelect, onClear }) {
  return (
    <section className="flex min-h-[560px] flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
      <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-4">
        <h2 className="flex items-center gap-2 text-lg font-bold text-[var(--heading)]">
          <Clock3 size={19} className="text-[var(--primary)]" />
          Recent Chats
        </h2>

        <button
          onClick={onClear}
          disabled={!chats.length}
          className="flex items-center gap-1 text-xs font-semibold text-[var(--primary)] hover:text-red-600 disabled:opacity-40"
        >
          <Trash2 size={15} />
          Clear All
        </button>
      </div>

      <div className="flex-1 divide-y divide-[var(--border)]">
        {chats.length > 0 ? (
          chats.map((chat) => (
            <ChatHistoryItem
              key={chat.id}
              chat={chat}
              active={activeId === chat.id}
              onClick={() => onSelect(chat.id)}
            />
          ))
        ) : (
          <div className="p-6 text-center text-sm text-[var(--text-secondary)]">
            No conversations yet. Start a new chat.
          </div>
        )}
      </div>

      <div className="border-t border-[var(--border)] bg-[var(--sidebar)] p-3 text-center text-[11px] text-[var(--text-secondary)]">
        Chat history is separate from boutique records.
      </div>
    </section>
  );
}
