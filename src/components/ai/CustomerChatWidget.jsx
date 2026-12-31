import { useEffect, useRef, useState } from "react";
import {
  X,
  Send,
  Sparkles,
  LoaderCircle,
  MessageCircle,
  ShoppingBag,
  ChevronDown,
  UserRound,
  RotateCcw,
} from "lucide-react";

import { sendCustomerAIMessage } from "../../services/ai/aiService";

const starterMessage = {
  role: "assistant",
  text: "Hello! Welcome to SmartStock. I'm Zahra Kakar. I can help you find dresses by colour, size, category and availability. What are you looking for?",
  products: [],
};

const suggestedQuestions = [
  "Do you have red evening dresses?",
  "Show me available bridal dresses.",
  "Which dresses are available in size M?",
  "Do you have golden dresses?",
  "Show me dresses with low stock.",
  "What dresses are currently available?",
];

function ProductResults({ products }) {
  if (!products?.length) return null;

  return (
    <div className="mt-3 grid grid-cols-1 gap-2">
      {products.map((product, index) => (
        <div
          key={product.id || `${product.name}-${index}`}
          className="flex gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2.5"
        >
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className="h-20 w-16 shrink-0 rounded-lg object-cover"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
          ) : (
            <div className="flex h-20 w-16 shrink-0 items-center justify-center rounded-lg bg-[var(--light-beige)] text-[var(--primary)]">
              <ShoppingBag size={20} />
            </div>
          )}

          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-[var(--heading)]">
              {product.name}
            </p>

            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              {product.color || "Colour not listed"}
              {" · "}
              Size {product.size || "Not listed"}
            </p>

            <p className="mt-1 text-sm font-semibold text-[var(--primary)]">
              Price:{" "}
              {product.price !== null && product.price !== undefined
                ? product.price
                : "Not listed"}
            </p>

            <p
              className={`mt-1 text-[11px] font-medium ${
                product.quantity > 0 ? "text-emerald-700" : "text-red-600"
              }`}
            >
              {product.availability}
              {" · "}
              Qty: {product.quantity}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function CustomerChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([starterMessage]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, open]);

  const resetChat = () => {
    if (loading) return;
    setMessages([starterMessage]);
    setInput("");
  };

  const submit = async (event, selectedQuestion) => {
    event?.preventDefault();

    const question = String(selectedQuestion ?? input).trim();

    if (!question || loading) return;

    const history = messages
      .filter(
        (message) =>
          ["user", "assistant"].includes(message.role) && message.text,
      )
      .slice(-12)
      .map((message) => ({
        role: message.role,
        content: message.text,
      }));

    setInput("");

    setMessages((current) => [
      ...current,
      {
        role: "user",
        text: question,
      },
    ]);

    setLoading(true);

    try {
      const result = await sendCustomerAIMessage(question, history);

      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          text: result.answer || "Sorry, I could not prepare an answer.",
          products: result.products || [],
          sources: result.sources || [],
        },
      ]);
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          text:
            error.message ||
            "Sorry, the service is temporarily unavailable. Please try again.",
          products: [],
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[10000] font-sans">
      {open && (
        <section className="mb-3 flex h-[min(680px,82vh)] w-[min(400px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--background)] shadow-2xl">
          {/* Header */}
          <header className="flex items-center gap-3 bg-[var(--primary)] px-4 py-4 text-white">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15">
              <UserRound size={22} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">Zahra Kakar</p>
              <p className="mt-0.5 text-[11px] text-white/80">
                SmartStock Dress Assistant
              </p>
              <p className="mt-1 text-[10px] text-white/70">
                Here to help you find your dress
              </p>
            </div>

            <button
              onClick={resetChat}
              disabled={loading}
              title="New conversation"
              aria-label="New conversation"
              className="rounded-full p-2 hover:bg-white/15 disabled:opacity-40"
            >
              <RotateCcw size={17} />
            </button>

            <button
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-full p-2 hover:bg-white/15"
            >
              <ChevronDown size={20} />
            </button>
          </header>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto p-3">
            {messages.map((message, index) => (
              <div
                key={`${index}-${message.role}`}
                className={`flex ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {message.role === "assistant" && (
                  <div className="mr-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--light-beige)] text-[var(--primary)]">
                    <UserRound size={16} />
                  </div>
                )}

                <div
                  className={`max-w-[88%] rounded-2xl px-3 py-2.5 text-sm leading-6 ${
                    message.role === "user"
                      ? "rounded-br-md bg-[var(--primary)] text-white"
                      : "rounded-bl-md border border-[var(--border)] bg-[var(--surface)] text-[var(--heading)]"
                  }`}
                >
                  {message.role === "assistant" && (
                    <p className="mb-1 text-[10px] font-semibold text-[var(--primary)]">
                      Zahra Kakar
                    </p>
                  )}

                  <p className="whitespace-pre-wrap">{message.text}</p>

                  {message.role === "assistant" && (
                    <ProductResults products={message.products} />
                  )}
                </div>
              </div>
            ))}

            {/* Suggested Questions */}
            {messages.length === 1 && !loading && (
              <div className="pl-10">
                <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[var(--heading)]">
                  <Sparkles size={14} className="text-[var(--primary)]" />
                  Suggested Questions
                </div>

                <div className="flex flex-wrap gap-2">
                  {suggestedQuestions.map((item) => (
                    <button
                      key={item}
                      onClick={() => submit(null, item)}
                      disabled={loading}
                      className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-left text-[11px] leading-4 text-[var(--heading)] transition hover:border-[var(--primary)] disabled:opacity-50"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {loading && (
              <div className="flex items-center gap-2 pl-10 text-xs text-[var(--text-secondary)]">
                <LoaderCircle
                  size={15}
                  className="animate-spin text-[var(--primary)]"
                />
                Zahra is preparing your answer...
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={(event) => submit(event)}
            className="flex gap-2 border-t border-[var(--border)] bg-[var(--surface)] p-3"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask Zahra about dresses..."
              maxLength={500}
              disabled={loading}
              className="min-w-0 flex-1 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-3 text-sm text-[var(--heading)] outline-none focus:border-[var(--primary)] disabled:opacity-60"
            />

            <button
              type="submit"
              disabled={!input.trim() || loading}
              aria-label="Send message"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--primary)] text-white disabled:opacity-40"
            >
              {loading ? (
                <LoaderCircle size={17} className="animate-spin" />
              ) : (
                <Send size={17} />
              )}
            </button>
          </form>

          <p className="bg-[var(--surface)] pb-2 text-center text-[10px] text-[var(--text-secondary)]">
            Dress details are checked against current SmartStock inventory.
          </p>
        </section>
      )}

      {/* Floating Button */}
      <button
        onClick={() => {
          setOpen((value) => !value);
          if (!open) {
            setTimeout(() => inputRef.current?.focus(), 100);
          }
        }}
        className="ml-auto flex h-14 items-center gap-2 rounded-full bg-[var(--primary)] px-5 text-white shadow-xl transition hover:-translate-y-1 hover:shadow-2xl"
        aria-label={open ? "Close chat" : "Chat with Zahra Kakar"}
      >
        {open ? <X size={20} /> : <MessageCircle size={21} />}

        <span className="text-sm font-semibold">
          {open ? "Close" : "Chat with Zahra"}
        </span>

        {!open && <Sparkles size={15} />}
      </button>
    </div>
  );
}
