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

export function CatalogSummary({ dresses = [] }) {
  const total = dresses.length;
  const available = dresses.filter((d) => Number(d.quantity) > 5).length;
  const low = dresses.filter(
    (d) => Number(d.quantity) > 0 && Number(d.quantity) <= 5,
  ).length;
  const out = dresses.filter((d) => Number(d.quantity) <= 0).length;

  const cards = [
    {
      label: "Total Dresses",
      value: total,
      icon: Shirt,
      iconStyle: "bg-[#e9ede5] text-[#5f6f5c]",
    },
    {
      label: "In Stock",
      value: available,
      icon: Package,
      iconStyle: "bg-[#e7f0e7] text-[#547b59]",
    },
    {
      label: "Low Stock",
      value: low,
      icon: Layers,
      iconStyle: "bg-[#f5efe1] text-[#a18448]",
    },
    {
      label: "Out of Stock",
      value: out,
      icon: SlidersHorizontal,
      iconStyle: "bg-[#f4e9e7] text-[#a66c62]",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map(({ label, value, icon: Icon, iconStyle }) => (
        <div
          key={label}
          className={`${panelClass} flex min-h-[112px] items-center justify-start gap-3 p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-md`}
        >
          <div className="order-2 min-w-0 flex-1 text-left">
            <p className={`text-sm font-medium ${mutedText}`}>{label}</p>
            <p className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)]">
              {value}
            </p>
            <p className={`mt-1 text-xs ${mutedText}`}>Collection overview</p>
          </div>
          <div
            className={`order-1 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${iconStyle}`}
          >
            <Icon size={26} strokeWidth={1.8} />
          </div>
        </div>
      ))}
    </div>
  );
}
