import { LoaderCircle } from "lucide-react";

export default function CustomerLoading({ message = "Loading customers..." }) {
  return <div role="status" className="flex min-h-48 flex-col items-center justify-center gap-3 text-sm text-[var(--text-secondary)]"><LoaderCircle className="animate-spin text-[var(--primary)]" size={28}/>{message}</div>;
}
