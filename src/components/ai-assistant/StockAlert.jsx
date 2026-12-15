import { AlertCircle } from "lucide-react";

export default function StockAlert({ onClick }) {
  return (
    <div className="rounded-2xl border border-[#E9DCC9] bg-[#FFFCF7] p-3 shadow-sm">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="flex items-center gap-2 font-serif text-base font-bold text-[#3B2B20]">
            <AlertCircle size={21} className="text-[#C18B39]" />
            Stock Alert
          </h3>

          <p className="mt-2 text-xs leading-5 text-[#695747]">
            3 dresses are in low stock and need attention.
          </p>
        </div>

        <img
          src="https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=180&h=240&fit=crop"
          alt="Red evening dress"
          className="h-[76px] w-[58px] rounded-lg object-cover"
        />
      </div>

      <button
        onClick={onClick}
        className="mt-2 text-xs font-semibold text-[#99601D] hover:underline"
      >
        View Details →
      </button>
    </div>
  );
}
