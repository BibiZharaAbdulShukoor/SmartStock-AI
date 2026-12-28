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

export function CatalogEmptyState({ onReset }) {
  return (
    <div
      className={`${panelClass} flex flex-col items-center px-5 py-14 text-center`}
    >
      <div className="rounded-2xl bg-[var(--light-beige)] p-4 text-[var(--primary)]">
        <Shirt size={32} />
      </div>
      <h3 className="mt-4 font-bold text-[var(--text-primary)]">
        No dresses found
      </h3>
      <p className={`mt-1 max-w-sm text-sm ${mutedText}`}>
        Try changing your search or filters to discover dresses in your
        collection.
      </p>
      <button
        onClick={onReset}
        className="mt-4 rounded-xl border border-[var(--border)] px-4 py-2 text-sm font-semibold"
      >
        Clear Filters
      </button>
    </div>
  );
}
