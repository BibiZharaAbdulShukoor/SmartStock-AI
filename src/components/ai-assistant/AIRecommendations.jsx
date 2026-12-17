import { Heart } from "lucide-react";

export default function AIRecommendations() {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
      <h3 className="mb-2 flex items-center gap-2 font-bold text-[var(--heading)]">
        <Heart size={18} className="text-[var(--primary)]" />
        Smart Recommendations
      </h3>

      <p className="text-xs leading-5 text-[var(--text-secondary)]">
        Review fast-moving styles and consider replenishing popular sizes before
        the next busy period.
      </p>
    </div>
  );
}
