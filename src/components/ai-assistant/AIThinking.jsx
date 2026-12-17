import { Bot } from "lucide-react";

export default function AIThinking() {
  return (
    <div className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--light-beige)] text-[var(--primary)]">
        <Bot size={21} />
      </span>

      <span className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-[var(--heading)]">
        Thinking
        <span className="ml-1 inline-flex gap-1">
          <i className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--primary)]" />
          <i className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--primary)] [animation-delay:120ms]" />
          <i className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--primary)] [animation-delay:240ms]" />
        </span>
      </span>
    </div>
  );
}
