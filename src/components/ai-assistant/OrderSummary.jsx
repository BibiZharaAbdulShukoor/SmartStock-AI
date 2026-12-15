import { ClipboardList, ShoppingBag } from "lucide-react";

export default function OrderSummary({ onClick }) {
  return (
    <div className="rounded-2xl border border-[#E9DCC9] bg-[#FFFCF7] p-3 shadow-sm">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="flex items-center gap-2 font-serif text-base font-bold text-[#3B2B20]">
            <ClipboardList size={21} className="text-[#C18B39]" />
            Order Summary
          </h3>

          <p className="mt-2 text-xs leading-5 text-[#695747]">
            8 orders are awaiting confirmation.
          </p>
        </div>

        <div className="flex h-[76px] w-[58px] items-center justify-center rounded-xl bg-[#F7E7CC] text-[#C18B39]">
          <ShoppingBag size={38} strokeWidth={1.4} />
        </div>
      </div>

      <button
        onClick={onClick}
        className="mt-2 text-xs font-semibold text-[#99601D] hover:underline"
      >
        View Orders →
      </button>
    </div>
  );
}
