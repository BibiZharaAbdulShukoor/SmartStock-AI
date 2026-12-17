import { Paperclip, Mic, Send } from "lucide-react";

export default function ChatInput({ value, onChange, onSend, disabled }) {
  return (
    <div className="flex items-center gap-2 rounded-2xl border border-[#E7D9C7] bg-[#FFFCF8] p-2 shadow-sm focus-within:border-[#C18B39]">
      <button
        type="button"
        title="Attachment support will be added later"
        className="rounded-lg p-2 text-[#8C7966] hover:bg-[#F7EBD9]"
      >
        <Paperclip size={19} />
      </button>

      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            onSend();
          }
        }}
        placeholder="Ask anything about your boutique..."
        className="min-w-0 flex-1 bg-transparent px-1 py-2 text-sm text-[#3E3024] outline-none placeholder:text-[#A99A89]"
      />

      <button
        type="button"
        title="Voice input support will be added later"
        className="rounded-lg p-2 text-[#8C7966] hover:bg-[#F7EBD9]"
      >
        <Mic size={19} />
      </button>

      <button
        type="button"
        onClick={onSend}
        disabled={disabled || !value.trim()}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#D7A34D] to-[#B77B27] text-white shadow-sm transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Send size={19} />
      </button>
    </div>
  );
}
