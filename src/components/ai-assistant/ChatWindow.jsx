import { MoreHorizontal, Sparkles, Bot } from "lucide-react";

import ChatMessages from "./ChatMessages";
import SuggestedQuestions from "./SuggestedQuestions";
import ChatInput from "./ChatInput";
import AIThinking from "./AIThinking";

export default function ChatWindow({
  messages,
  input,
  onInputChange,
  onSend,
  thinking,
  onCopy,
  onRegenerate,
}) {
  const isWelcome = messages.length === 1 && messages[0].id === "welcome";

  return (
    <section className="flex min-h-[700px] flex-col overflow-hidden rounded-2xl border border-[#E9DCC9] bg-[#FFFCF7] shadow-sm">
      {/* Chat Header */}
      <div className="flex items-center justify-between border-b border-[#F0E5D6] px-4 py-4">
        <h2 className="flex items-center gap-2 font-serif text-lg font-bold text-[#38291E]">
          <Sparkles size={20} className="text-[#C18B39]" />
          SmartStock Assistant
        </h2>

        <button
          className="rounded-lg p-2 text-[#7D6A58] hover:bg-[#F6EBDC]"
          title="More options"
        >
          <MoreHorizontal size={21} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-5">
        {isWelcome && (
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#F8E5C1] to-[#D9A64F] text-[#8E5C1E]">
                <Bot size={25} />
              </span>

              <div className="rounded-2xl rounded-tl-sm border border-[#EADCC9] bg-[#FFF6E9] px-4 py-3 text-sm leading-6 text-[#443326]">
                <b>Hello, Admin! How can I help your boutique today?</b>

                <p className="mt-1">
                  I can analyze your sales, inventory, customers and more...{" "}
                  <span className="text-[#C18B39]">♥</span>
                </p>
              </div>
            </div>

            <SuggestedQuestions onAsk={onSend} />
          </div>
        )}

        <ChatMessages
          messages={messages.filter((message) => message.id !== "welcome")}
          onCopy={onCopy}
          onRegenerate={onRegenerate}
        />

        {thinking && <AIThinking />}
      </div>

      {/* Chat Input */}
      <div className="border-t border-[#F0E5D6] bg-[#FFFCF8] p-3 sm:p-4">
        <ChatInput
          value={input}
          onChange={onInputChange}
          onSend={() => onSend()}
          disabled={thinking}
        />

        <p className="mt-2 text-center text-[10px] text-[#A29382]">
          AI can make mistakes. Verify important information before taking
          action.
        </p>
      </div>
    </section>
  );
}
