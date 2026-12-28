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

export function CollectionBanner({ onManage }) {
  return (
    <section className="flex flex-col gap-4 rounded-2xl border border-[var(--border)] bg-[var(--light-beige)] p-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <div className="rounded-xl bg-white/70 p-3 text-[var(--primary)]">
          <Sparkles size={22} />
        </div>
        <div>
          <h2 className="font-bold text-[var(--text-primary)]">
            Your Collection, Beautifully Organized
          </h2>
          <p className={`mt-1 text-sm ${mutedText}`}>
            Manage stock levels and keep your boutique collection up to date.
          </p>
        </div>
      </div>
      <button
        onClick={onManage}
        className="shrink-0 rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-white"
      >
        Manage Your Collection
      </button>
    </section>
  );
}
