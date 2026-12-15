import { Trash2, X } from "lucide-react";

export default function ClearHistoryModal({ open, onClose, onConfirm }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#21170F]/40 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="clear-history-title"
        className="w-full max-w-sm rounded-2xl border border-[#E8D6BC] bg-[#FFFCF7] p-5 shadow-2xl"
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FBE8D9] text-[#B65A35]">
            <Trash2 size={20} />
          </span>

          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-2 text-[#8D7B68] hover:bg-[#F5EBDD]"
          >
            <X size={18} />
          </button>
        </div>

        <h3
          id="clear-history-title"
          className="font-serif text-xl font-bold text-[#39291D]"
        >
          Clear chat history?
        </h3>

        <p className="mt-2 text-sm leading-6 text-[#766553]">
          This removes the conversation history from this page. Dresses,
          inventory, customers and orders will not be affected.
        </p>

        <div className="mt-5 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="rounded-xl border border-[#E5D6C3] px-4 py-2 text-sm text-[#665342] hover:bg-[#F8F0E5]"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="rounded-xl bg-[#A94E35] px-4 py-2 text-sm font-semibold text-white hover:bg-[#923F2A]"
          >
            Clear History
          </button>
        </div>
      </div>
    </div>
  );
}
