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

export function DressStatusBadge({ quantity }) {
  const qty = Number(quantity) || 0;
  const status =
    qty <= 0
      ? { label: "Out of Stock", style: "bg-red-50 text-red-700" }
      : qty <= 5
        ? { label: "Low Stock", style: "bg-amber-50 text-amber-700" }
        : { label: "In Stock", style: "bg-emerald-50 text-emerald-700" };

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${status.style}`}
    >
      {status.label}
    </span>
  );
}
