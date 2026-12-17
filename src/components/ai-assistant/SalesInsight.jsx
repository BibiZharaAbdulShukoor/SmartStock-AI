import { TrendingUp } from "lucide-react";

export default function SalesInsight({ onClick }) {
  return (
    <div className="rounded-2xl border border-[#E9DCC9] bg-[#FFFCF7] p-3 shadow-sm">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="flex items-center gap-2 font-serif text-base font-bold text-[#3B2B20]">
            <TrendingUp size={21} className="text-[#C18B39]" />
            Sales Insight
          </h3>

          <p className="mt-2 text-xs leading-5 text-[#695747]">
            Evening dresses are performing well this month.
          </p>
        </div>

        <img
          src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=180&h=240&fit=crop"
          alt="Evening dress"
          className="h-[76px] w-[58px] rounded-lg object-cover"
        />
      </div>

      <button
        onClick={onClick}
        className="mt-2 text-xs font-semibold text-[#99601D] hover:underline"
      >
        View Report →
      </button>
    </div>
  );
}
