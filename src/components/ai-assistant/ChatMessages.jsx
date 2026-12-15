import UserMessage from "./UserMessage";
import AIMessage from "./AIMessage";

export default function ChatMessages({ messages, onCopy, onRegenerate }) {
  return (
    <div className="space-y-5">
      {messages.map((message) =>
        message.role === "user" ? (
          <UserMessage
            key={message.id}
            text={message.text}
            time={message.time}
          />
        ) : (
          <AIMessage
            key={message.id}
            message={message}
            onCopy={onCopy}
            onRegenerate={onRegenerate}
          />
        ),
      )}
    </div>
  );
}
