import {
  Plus,
  Download,
  Search,
  SlidersHorizontal,
  Heart,
  Eye,
  Pencil,
  Trash2,
  X,
  Package,
  Shirt,
  Layers,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Sparkles,
  RotateCcw,
} from "lucide-react";
import { panelClass, mutedText } from "./catalogStyles";

export function RecentAdditions({ dresses = [], onViewAll, onSelect }) {
  const recent = [...dresses]
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    .slice(0, 4);
  return (
    <section className={`${panelClass} p-4`}>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="font-bold text-[var(--text-primary)]">
          Recent Additions
        </h2>
        <button
          onClick={onViewAll}
          className="text-xs font-semibold text-[var(--primary)] hover:underline"
        >
          View All
        </button>
      </div>
      {recent.length ? (
        <div className="space-y-3">
          {recent.map((d) => (
            <button
              key={d.id}
              onClick={() => onSelect(d)}
              className="flex w-full items-center gap-3 text-left"
            >
              {d.image || d.imageUrl ? (
                <img
                  src={d.image || d.imageUrl}
                  alt=""
                  className="h-12 w-10 shrink-0 rounded-lg object-cover object-top"
                />
              ) : (
                <div className="flex h-12 w-10 items-center justify-center rounded-lg bg-[var(--sidebar-bg)]">
                  <Shirt size={18} />
                </div>
              )}
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold text-[var(--text-primary)]">
                  {d.name}
                </span>
                <span className={`text-xs ${mutedText}`}>
                  {d.category || "Uncategorized"}
                </span>
              </span>
              <ArrowUpRight size={15} className={mutedText} />
            </button>
          ))}
        </div>
      ) : (
        <p className={`text-sm ${mutedText}`}>No recent additions.</p>
      )}
    </section>
  );
}
