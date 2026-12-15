import { useCallback, useMemo, useState } from "react";

import { sendAIMessage } from "../services/ai/aiService";

// Welcome Message
const welcomeMessage = {
  id: "welcome",
  role: "ai",
  text: "Hello, Admin! How can I help your boutique today?\nI can analyze your sales, inventory, customers and more...",
};

// Sample Chat History
const initialChats = [
  {
    id: "chat-1",
    title: "Which dresses need restocking this week?",
    time: "2 min ago",
  },
  {
    id: "chat-2",
    title: "Show top-selling dresses",
    time: "15 min ago",
  },
  {
    id: "chat-3",
    title: "What's our total sales?",
    time: "1 hour ago",
  },
  {
    id: "chat-4",
    title: "Customer insights",
    time: "2 hours ago",
  },
  {
    id: "chat-5",
    title: "Rental performance",
    time: "1 day ago",
  },
];

export default function useAIChat() {
  const [chats, setChats] = useState(initialChats);

  const [activeId, setActiveId] = useState("chat-1");

  const [messagesByChat, setMessagesByChat] = useState({
    "chat-1": [welcomeMessage],
  });

  const [input, setInput] = useState("");

  const [thinking, setThinking] = useState(false);

  const [error, setError] = useState("");

  // Active Conversation Messages
  const messages = useMemo(() => {
    if (!activeId) return [];

    return messagesByChat[activeId] || [welcomeMessage];
  }, [messagesByChat, activeId]);

  // Start New Conversation
  const startNewConversation = useCallback(() => {
    const id = `chat-${Date.now()}`;

    setChats((previous) => [
      {
        id,
        title: "New conversation",
        time: "Just now",
      },
      ...previous,
    ]);

    setMessagesByChat((previous) => ({
      ...previous,
      [id]: [welcomeMessage],
    }));

    setActiveId(id);
    setInput("");
    setError("");
  }, []);

  // Select Previous Conversation
  const selectConversation = useCallback((id) => {
    setActiveId(id);
    setInput("");
    setError("");
  }, []);

  // Send Message
  const sendMessage = useCallback(
    async (question = input) => {
      const text = question.trim();

      if (!text || thinking || !activeId) return;

      const currentId = activeId;

      const userMessage = {
        id: `user-${Date.now()}`,
        role: "user",
        text,
        time: "Just now",
      };

      // Show User Message Immediately
      setMessagesByChat((previous) => ({
        ...previous,
        [currentId]: [
          ...(previous[currentId] || [welcomeMessage]).filter(
            (item) => item.id !== "welcome",
          ),
          userMessage,
        ],
      }));

      // Update Conversation Title
      setChats((previous) =>
        previous.map((chat) =>
          chat.id === currentId && chat.title === "New conversation"
            ? {
                ...chat,
                title: text.length > 48 ? `${text.slice(0, 48)}...` : text,
                time: "Just now",
              }
            : chat,
        ),
      );

      setInput("");
      setThinking(true);
      setError("");

      try {
        const reply = await sendAIMessage(text);

        const aiMessage = {
          id: `ai-${Date.now()}`,
          role: "ai",
          ...reply,
        };

        setMessagesByChat((previous) => ({
          ...previous,
          [currentId]: [
            ...(previous[currentId] || []).filter(
              (item) => item.id !== "welcome",
            ),
            userMessage,
            aiMessage,
          ],
        }));
      } catch (requestError) {
        setError(
          requestError?.message || "Something went wrong. Please try again.",
        );
      } finally {
        setThinking(false);
      }
    },
    [input, thinking, activeId],
  );

  // Clear Chat History
  const clearHistory = useCallback(() => {
    setChats([]);
    setMessagesByChat({});
    setActiveId(null);
    setInput("");
    setError("");
  }, []);

  // Copy AI Response
  const copyMessage = useCallback(async (text) => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      }
    } catch {
      setError("Could not copy this response.");
    }
  }, []);

  // Regenerate AI Response
  const regenerateMessage = useCallback(
    (message) => {
      if (message?.role !== "ai") return;

      const currentMessages = messagesByChat[activeId] || [];

      const lastUser = [...currentMessages]
        .reverse()
        .find((item) => item.role === "user");

      if (lastUser) {
        sendMessage(lastUser.text);
      }
    },
    [messagesByChat, activeId, sendMessage],
  );

  return {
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
  };
}
