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

export function CatalogLoading() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {[1, 2, 3, 4, 5, 6].map((n) => (
        <div key={n} className={`${panelClass} animate-pulse overflow-hidden`}>
          <div className="aspect-[4/5] max-h-[320px] bg-[var(--sidebar-bg)]" />
          <div className="flex flex-1 flex-col space-y-3 p-4">
            <div className="h-4 w-2/3 rounded bg-[var(--sidebar-bg)]" />
            <div className="h-3 w-1/2 rounded bg-[var(--sidebar-bg)]" />
            <div className="h-9 rounded bg-[var(--sidebar-bg)]" />
          </div>
        </div>
      ))}
    </div>
  );
}
