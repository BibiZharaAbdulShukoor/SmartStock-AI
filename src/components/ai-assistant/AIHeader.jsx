import { Bot, Plus } from "lucide-react";

export default function AIHeader({ onNewConversation }) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-5">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--light-beige)] text-[var(--primary)] shadow-sm">
          <Bot size={36} />
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-bold text-[var(--heading)] sm:text-4xl">
              AI Assistant
            </h1>

            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--light-beige)] px-3 py-1 text-xs font-semibold text-[var(--primary)]">
              <span className="h-2 w-2 rounded-full bg-[var(--primary)]" />
              AI Online
            </span>
          </div>

          <p className="mt-1 text-sm text-[var(--text-secondary)] sm:text-base">
            Your intelligent boutique management companion
          </p>
        </div>
      </div>

      <button
        onClick={onNewConversation}
        className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[var(--primary-hover)] hover:shadow-lg"
      >
        <Plus size={19} />
        New Conversation
      </button>
    </div>
  );
}
