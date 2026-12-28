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
  PackageSearch,
  Layers,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Sparkles,
  RotateCcw,
} from "lucide-react";
import { panelClass, mutedText } from "./catalogStyles";

export function CatalogHeader({ onExport, onAdd }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--light-beige)] text-[var(--primary)]">
            <PackageSearch size={23} />
          </div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
            Dresses Catalog
          </h1>
        </div>
        <p className={`mt-1 text-sm ${mutedText}`}>
          Explore and discover your boutique's dress collection.
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={onExport}
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition hover:bg-[var(--sidebar-bg)]"
        >
          <Download size={17} /> Export Catalog
        </button>
        <button
          onClick={onAdd}
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
        >
          <Plus size={18} /> Add New Dress
        </button>
      </div>
    </div>
  );
}
