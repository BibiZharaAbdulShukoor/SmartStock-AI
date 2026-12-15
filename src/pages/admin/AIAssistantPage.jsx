import { useState } from "react";
import { useNavigate } from "react-router-dom";

import AIHeader from "../../components/ai-assistant/AIHeader";
import ChatHistory from "../../components/ai-assistant/ChatHistory";
import ChatWindow from "../../components/ai-assistant/ChatWindow";
import AIInsights from "../../components/ai-assistant/AIInsights";
import ClearHistoryModal from "../../components/ai-assistant/ClearHistoryModal";

import useAIChat from "../../hooks/useAIChat";

export default function AIAssistantPage() {
  const navigate = useNavigate();

  const [clearModalOpen, setClearModalOpen] = useState(false);

  const {
    chats,
    activeId,
    messages,
    input,
    setInput,
    thinking,
    error,
    startNewConversation,
    selectConversation,
    sendMessage,
    clearHistory,
    copyMessage,
    regenerateMessage,
  } = useAIChat();

  // Confirm Clear History
  const handleClearHistory = () => {
    clearHistory();
    setClearModalOpen(false);
  };

  return (
    <main className="min-h-full bg-[#FBF6EE] p-3 text-[#302218] sm:p-5 lg:p-6">
      {/* Page Header */}
      <AIHeader onNewConversation={startNewConversation} />

      {/* Main Layout */}
      <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-[minmax(235px,0.86fr)_minmax(440px,1.72fr)_minmax(260px,0.96fr)]">
        {/* Recent Chats */}
        <div className="order-2 xl:order-1">
          <ChatHistory
            chats={chats}
            activeId={activeId}
            onSelect={selectConversation}
            onClear={() => setClearModalOpen(true)}
          />
        </div>

        {/* Chat Window */}
        <div className="order-1 xl:order-2">
          <ChatWindow
            messages={messages}
            input={input}
            onInputChange={setInput}
            onSend={sendMessage}
            thinking={thinking}
            onCopy={copyMessage}
            onRegenerate={regenerateMessage}
          />

          {error && (
            <p
              role="alert"
              className="mt-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700"
            >
              {error}
            </p>
          )}
        </div>

        {/* AI Insights */}
        <div className="order-3">
          <AIInsights
            onInventory={() => navigate("/admin/inventory")}
            onReports={() => navigate("/admin/reports")}
            onOrders={() => navigate("/admin/orders")}
            onAsk={sendMessage}
          />
        </div>
      </div>

      {/* Clear History Modal */}
      <ClearHistoryModal
        open={clearModalOpen}
        onClose={() => setClearModalOpen(false)}
        onConfirm={handleClearHistory}
      />
    </main>
  );
}
