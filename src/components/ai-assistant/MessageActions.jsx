import { Copy, RefreshCw, ThumbsUp, ThumbsDown } from "lucide-react";

export default function MessageActions({
  onCopy,
  onRegenerate,
  onLike,
  onDislike,
}) {
  return (
    <div className="mt-3 flex items-center gap-3 text-[#9B8874]">
      <button
        title="Copy response"
        onClick={onCopy}
        className="hover:text-[#A86F25]"
      >
        <Copy size={14} />
      </button>

      <button
        title="Regenerate response"
        onClick={onRegenerate}
        className="hover:text-[#A86F25]"
      >
        <RefreshCw size={14} />
      </button>

      <button title="Helpful" onClick={onLike} className="hover:text-green-700">
        <ThumbsUp size={14} />
      </button>

      <button
        title="Not helpful"
        onClick={onDislike}
        className="hover:text-red-600"
      >
        <ThumbsDown size={14} />
      </button>
    </div>
  );
}
