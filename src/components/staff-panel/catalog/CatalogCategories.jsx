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

export function CatalogCategories({
  categories = [],
  dresses = [],
  selected,
  onSelect,
}) {
  const counts = categories.map((category) => ({
    name: category,
    count: dresses.filter(
      (d) =>
        String(d.category || "")
          .trim()
          .toLowerCase() ===
        String(category || "")
          .trim()
          .toLowerCase(),
    ).length,
  }));
  return (
    <section className={`${panelClass} p-4`}>
      <h2 className="mb-3 font-bold text-[var(--text-primary)]">Categories</h2>
      <div className="space-y-1">
        <button
          onClick={() => onSelect("")}
          className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm ${!selected ? "bg-[var(--light-beige)] font-semibold text-[var(--primary)]" : "hover:bg-[var(--sidebar-bg)]"}`}
        >
          <span>All Categories</span>
          <span>{dresses.length}</span>
        </button>
        {counts.map((item) => (
          <button
            key={item.name}
            onClick={() => onSelect(item.name)}
            className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm ${selected === item.name ? "bg-[var(--light-beige)] font-semibold text-[var(--primary)]" : "hover:bg-[var(--sidebar-bg)]"}`}
          >
            <span className="truncate">{item.name}</span>
            <span>{item.count}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
