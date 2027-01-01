import { useEffect, useMemo, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSanitize from "rehype-sanitize";

import {
  Bot,
  Send,
  Sparkles,
  LoaderCircle,
  Globe2,
  ShieldCheck,
  Plus,
  MessageSquare,
  Trash2,
  TrendingUp,
  Tags,
  BarChart3,
} from "lucide-react";

import { auth } from "../../firebase/firebase";
import { sendAdminAIMessage } from "../../services/ai/aiService";

const STORAGE_KEY = "smartstock_admin_ai_chats";

const categories = [
  {
    id: "market",
    title: "Market Research",
    description: "General fashion-market knowledge and business insights.",
    icon: Globe2,
    questions: [
      "Explain the current evening dress market and important pricing factors.",
      "What fashion trends should an evening dress boutique consider?",
      "How can I research competitors and compare their collections?",
      "What factors affect bridal and evening dress prices?",
    ],
  },
  {
    id: "inventory",
    title: "Inventory Analysis",
    description: "Analyze stock and product performance.",
    icon: BarChart3,
    questions: [
      "Analyze my current inventory and identify low-stock dresses.",
      "Which dress categories have the highest stock quantity?",
      "Which products should I restock first?",
      "Analyze my inventory and give me business recommendations.",
    ],
  },
  {
    id: "pricing",
    title: "Pricing Strategy",
    description: "Improve product pricing.",
    icon: Tags,
    questions: [
      "Suggest a pricing strategy for my evening dress collection.",
      "Which factors should I consider before changing dress prices?",
      "How should I price my bridal collection?",
      "Analyze my current inventory prices and suggest improvements.",
    ],
  },
];

const nextQuestions = [
  "Can you explain this analysis in more detail?",
  "What actions do you recommend?",
  "Compare these findings with my current inventory.",
  "Give me a step-by-step business strategy.",
];

function createId() {
  return (
    globalThis.crypto?.randomUUID?.() ||
    `${Date.now()}-${Math.random().toString(36).slice(2)}`
  );
}

function formatDate(value) {
  return new Date(value).toLocaleDateString();
}

function readChats() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export default function AdminAIAssistantPage() {
  const [chats, setChats] = useState(readChats);
  const [activeChatId, setActiveChatId] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const activeChat = useMemo(
    () => chats.find((chat) => chat.id === activeChatId) || null,
    [chats, activeChatId],
  );

  const messages = activeChat?.messages || [];

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(chats));
  }, [chats]);

  const newChat = () => {
    setActiveChatId(null);
    setSelectedCategory(null);
    setQuestion("");
    setError("");
  };

  const openChat = (id) => {
    setActiveChatId(id);
    setSelectedCategory(null);
    setQuestion("");
    setError("");
  };

  const deleteChat = (id) => {
    setChats((previous) => previous.filter((chat) => chat.id !== id));

    if (activeChatId === id) newChat();
  };

  const ask = async (value) => {
    const prompt = String(value ?? question).trim();

    if (!prompt || loading) return;

    const chatId = activeChatId || createId();
    const now = new Date().toISOString();

    const previousChat = chats.find((chat) => chat.id === chatId);
    const previousMessages = previousChat?.messages || [];

    const history = previousMessages.map((message) => ({
      role: message.role,
      content: message.content,
    }));

    const userMessage = {
      id: createId(),
      role: "user",
      content: prompt,
      createdAt: now,
    };

    const updatedChat = previousChat
      ? {
          ...previousChat,
          messages: [...previousMessages, userMessage],
          updatedAt: now,
        }
      : {
          id: chatId,
          title: prompt.slice(0, 55),
          messages: [userMessage],
          createdAt: now,
          updatedAt: now,
        };

    setChats((previous) => {
      const exists = previous.some((chat) => chat.id === chatId);

      return exists
        ? previous.map((chat) => (chat.id === chatId ? updatedChat : chat))
        : [updatedChat, ...previous];
    });

    setActiveChatId(chatId);
    setQuestion("");
    setError("");
    setSelectedCategory(null);
    setLoading(true);

    try {
      const result = await sendAdminAIMessage(
        prompt,
        auth.currentUser,
        history,
      );

      const assistantMessage = {
        id: createId(),
        role: "assistant",
        content: result.answer,
        sources: Array.isArray(result.sources) ? result.sources : [],
        createdAt: new Date().toISOString(),
      };

      setChats((previous) =>
        previous.map((chat) =>
          chat.id === chatId
            ? {
                ...chat,
                messages: [...chat.messages, assistantMessage],
                updatedAt: new Date().toISOString(),
              }
            : chat,
        ),
      );
    } catch (err) {
      setError(err.message || "Unable to contact the assistant.");
    } finally {
      setLoading(false);
    }
  };

  const sortedChats = [...chats].sort(
    (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt),
  );

  return (
    <div className="mx-auto w-full max-w-7xl space-y-5 p-1 sm:p-3">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--primary)]">
            <Sparkles size={14} />
            Smart business intelligence
          </div>

          <h1 className="font-serif text-3xl font-semibold text-[var(--heading)] sm:text-4xl">
            AI Assistant
          </h1>

          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Inventory analysis, pricing and business insights.
          </p>
        </div>

        <button
          onClick={newChat}
          className="flex items-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-3 text-sm font-semibold text-white hover:opacity-90"
        >
          <Plus size={17} />
          New Chat
        </button>
      </div>

      <div className="grid gap-5 lg:grid-cols-[250px_minmax(0,1fr)]">
        <aside className="h-fit rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[var(--heading)]">
              Recent Chats
            </h2>
            <MessageSquare size={17} className="text-[var(--primary)]" />
          </div>

          {sortedChats.length === 0 ? (
            <p className="text-xs leading-5 text-[var(--text-secondary)]">
              Your conversations will appear here.
            </p>
          ) : (
            <div className="space-y-2">
              {sortedChats.map((chat) => (
                <div
                  key={chat.id}
                  className={`group flex items-center gap-2 rounded-xl border p-2 ${
                    activeChatId === chat.id
                      ? "border-[var(--primary)] bg-[var(--background)]"
                      : "border-transparent hover:bg-[var(--background)]"
                  }`}
                >
                  <button
                    onClick={() => openChat(chat.id)}
                    className="min-w-0 flex-1 text-left"
                  >
                    <p className="truncate text-xs font-medium text-[var(--heading)]">
                      {chat.title}
                    </p>
                    <p className="mt-1 text-[10px] text-[var(--text-secondary)]">
                      {formatDate(chat.updatedAt)}
                    </p>
                  </button>

                  <button
                    onClick={() => deleteChat(chat.id)}
                    title="Delete conversation"
                    className="rounded-lg p-1.5 text-[var(--text-secondary)] hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </aside>

        <section className="flex min-h-[650px] min-w-0 flex-col overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
          <div className="flex items-center gap-3 border-b border-[var(--border)] bg-[var(--light-beige)] p-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--primary)] text-white">
              <Bot size={23} />
            </div>

            <div className="min-w-0 flex-1">
              <h2 className="text-sm font-semibold text-[var(--heading)]">
                SmartStock Business Assistant
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                Inventory · Pricing · Business Insights
              </p>
            </div>

            <ShieldCheck size={20} className="text-[var(--primary)]" />
          </div>

          <div className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-6">
            {!activeChat && (
              <div className="space-y-5">
                <div className="py-4 text-center">
                  <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--light-beige)] text-[var(--primary)]">
                    <Sparkles size={28} />
                  </div>

                  <h3 className="text-lg font-semibold text-[var(--heading)]">
                    How can I help your business?
                  </h3>

                  <p className="mt-2 text-sm text-[var(--text-secondary)]">
                    Select a category or type your own question below.
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  {categories.map((category) => {
                    const Icon = category.icon;

                    return (
                      <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category.id)}
                        className={`rounded-2xl border p-4 text-left transition hover:border-[var(--primary)] ${
                          selectedCategory === category.id
                            ? "border-[var(--primary)] bg-[var(--background)]"
                            : "border-[var(--border)]"
                        }`}
                      >
                        <Icon size={22} className="text-[var(--primary)]" />
                        <h3 className="mt-3 text-sm font-semibold text-[var(--heading)]">
                          {category.title}
                        </h3>
                        <p className="mt-1 text-xs leading-5 text-[var(--text-secondary)]">
                          {category.description}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {selectedCategory && (
                  <div className="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-[var(--heading)]">
                        Suggested Questions
                      </h3>
                      <button
                        onClick={() => setSelectedCategory(null)}
                        className="text-xs text-[var(--primary)]"
                      >
                        Close
                      </button>
                    </div>

                    <div className="space-y-2">
                      {categories
                        .find((item) => item.id === selectedCategory)
                        ?.questions.map((item) => (
                          <button
                            key={item}
                            onClick={() => ask(item)}
                            disabled={loading}
                            className="flex w-full items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-left text-xs text-[var(--heading)] hover:border-[var(--primary)] disabled:opacity-50"
                          >
                            <Sparkles
                              size={15}
                              className="shrink-0 text-[var(--primary)]"
                            />
                            {item}
                          </button>
                        ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {message.role === "assistant" && (
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--light-beige)] text-[var(--primary)]">
                    <Bot size={19} />
                  </div>
                )}

                <div
                  className={`min-w-0 max-w-[90%] rounded-2xl p-4 sm:max-w-[85%] ${
                    message.role === "user"
                      ? "bg-[var(--primary)] text-white"
                      : "border border-[var(--border)] bg-[var(--background)] text-[var(--heading)]"
                  }`}
                >
                  {message.role === "assistant" ? (
                    <div className="prose prose-sm max-w-none break-words text-[var(--heading)] prose-headings:text-[var(--heading)] prose-a:text-[var(--primary)] prose-th:bg-[var(--light-beige)] prose-th:p-2 prose-td:border prose-td:border-[var(--border)] prose-td:p-2">
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        rehypePlugins={[rehypeSanitize]}
                        components={{
                          table: ({ children }) => (
                            <div className="my-4 overflow-x-auto rounded-xl border border-[var(--border)]">
                              <table className="w-full min-w-[450px] border-collapse text-left text-xs">
                                {children}
                              </table>
                            </div>
                          ),
                        }}
                      >
                        {message.content}
                      </ReactMarkdown>
                    </div>
                  ) : (
                    <p className="whitespace-pre-wrap text-sm leading-6">
                      {message.content}
                    </p>
                  )}

                  {message.sources?.length > 0 && (
                    <div className="mt-5 border-t border-[var(--border)] pt-3">
                      <p className="mb-2 text-xs font-semibold text-[var(--heading)]">
                        Sources
                      </p>
                      {message.sources.map((source, index) => (
                        <a
                          key={`${source.url}-${index}`}
                          href={source.url}
                          target="_blank"
                          rel="noreferrer"
                          className="block break-all py-1 text-xs text-[var(--primary)] underline"
                        >
                          {source.title || source.url}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
                <LoaderCircle
                  size={20}
                  className="animate-spin text-[var(--primary)]"
                />
                Analyzing your request...
              </div>
            )}

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                {error}
              </div>
            )}

            {!loading &&
              messages.length > 0 &&
              messages[messages.length - 1]?.role === "assistant" && (
                <div className="pl-12">
                  <p className="mb-2 text-xs font-semibold text-[var(--text-secondary)]">
                    Continue this conversation
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {nextQuestions.map((item) => (
                      <button
                        key={item}
                        onClick={() => ask(item)}
                        className="rounded-xl border border-[var(--border)] px-3 py-2 text-left text-xs text-[var(--heading)] hover:border-[var(--primary)]"
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              )}
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              ask(question);
            }}
            className="flex gap-2 border-t border-[var(--border)] p-3 sm:p-4"
          >
            <input
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Ask about your market, inventory or prices..."
              maxLength={1200}
              disabled={loading}
              className="min-w-0 flex-1 rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--heading)] outline-none focus:border-[var(--primary)] disabled:opacity-60"
            />

            <button
              type="submit"
              disabled={!question.trim() || loading}
              className="flex items-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-3 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-40"
            >
              {loading ? (
                <LoaderCircle size={17} className="animate-spin" />
              ) : (
                <Send size={17} />
              )}
              <span className="hidden sm:inline">Send</span>
            </button>
          </form>
        </section>
      </div>

      <p className="text-xs leading-5 text-[var(--text-secondary)]">
        This free configuration provides inventory analysis and general market
        guidance. Live competitor prices and current market research are not
        verified.
      </p>
    </div>
  );
}
