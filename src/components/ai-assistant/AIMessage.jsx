import { Bot, Lightbulb } from "lucide-react";
import AIResponseTable from "./AIResponseTable";
import DataSources from "./DataSources";
import MessageActions from "./MessageActions";

export default function AIMessage({ message, onCopy, onRegenerate }) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--light-beige)] text-[var(--primary)] shadow-sm">
        <Bot size={22} />
      </span>

      <div className="min-w-0 max-w-[92%] flex-1 rounded-2xl rounded-tl-sm border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm leading-6 text-[var(--heading)] shadow-sm">
        <p className="whitespace-pre-line">{message.text}</p>

        <AIResponseTable rows={message.rows} title={message.tableTitle} />

        {message.insight && (
          <div className="mt-3 flex items-start gap-2 rounded-xl border border-[var(--border)] bg-[var(--light-beige)] p-3 text-xs leading-5 text-[var(--heading)]">
            <Lightbulb size={18} className="shrink-0 text-[var(--primary)]" />

            <span>
              <b>AI Insight:</b> {message.insight}
            </span>
          </div>
        )}

        <DataSources sources={message.sources || ["Inventory", "Orders"]} />

        <MessageActions
          onCopy={() => onCopy(message.text)}
          onRegenerate={() => onRegenerate(message)}
          onLike={() => {}}
          onDislike={() => {}}
        />
      </div>
    </div>
  );
}
