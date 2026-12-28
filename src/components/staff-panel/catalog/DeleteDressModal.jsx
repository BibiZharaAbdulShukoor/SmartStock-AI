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

export function DeleteDressModal({ dress, onCancel, onConfirm, message }) {
  if (!dress) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/45 p-4">
      <div className="w-full max-w-md rounded-2xl bg-[var(--surface)] p-6 shadow-2xl">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
          <Trash2 size={22} />
        </div>
        <h2 className="text-lg font-bold text-[var(--text-primary)]">
          Delete Dress?
        </h2>
        <p className={`mt-2 text-sm leading-6 ${mutedText}`}>
          {message || (
            <>
              Are you sure you want to delete <strong>{dress.name}</strong>?
              This action cannot be undone.
            </>
          )}
        </p>
        <div className="mt-6 flex justify-end gap-2">
          <button
            onClick={onCancel}
            className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-semibold"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
          >
            Delete Dress
          </button>
        </div>
      </div>
    </div>
  );
}
