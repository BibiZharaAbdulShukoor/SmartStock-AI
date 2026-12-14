import {
  CheckCheck,
  Download,
  LoaderCircle,
  XCircle,
} from "lucide-react";

// Display actions that can be applied to multiple selected orders.
const BulkOrderActions = ({
  selectedCount = 0,
  onConfirmSelected,
  onMarkProcessing,
  onExportSelected,
  onCancelSelected,
  onClearSelection,
}) => {
  // Do not display bulk actions when no orders are selected.
  if (selectedCount === 0) {
    return null;
  }

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:flex-row sm:items-center sm:justify-between">
      {/* Display the number of selected orders. */}
      <div>
        <p className="text-sm font-semibold text-[var(--heading)]">
          {selectedCount} order{selectedCount === 1 ? "" : "s"} selected
        </p>

        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          Choose an action to apply to the selected orders.
        </p>
      </div>

      {/* Available bulk actions. */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onConfirmSelected}
          className="inline-flex items-center gap-2 rounded-lg bg-[var(--primary)] px-3 py-2 text-sm font-medium text-white transition hover:bg-[var(--primary-hover)]"
        >
          <CheckCheck size={16} />
          Confirm Selected
        </button>

        <button
          type="button"
          onClick={onMarkProcessing}
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-3 py-2 text-sm font-medium text-[var(--heading)] transition hover:bg-[var(--light-beige)]"
        >
          <LoaderCircle size={16} />
          Mark Processing
        </button>

        <button
          type="button"
          onClick={onExportSelected}
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-3 py-2 text-sm font-medium text-[var(--heading)] transition hover:bg-[var(--light-beige)]"
        >
          <Download size={16} />
          Export Selected
        </button>

        <button
          type="button"
          onClick={onCancelSelected}
          className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
        >
          <XCircle size={16} />
          Cancel Selected
        </button>

        <button
          type="button"
          onClick={onClearSelection}
          className="rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-secondary)] transition hover:bg-[var(--light-beige)]"
        >
          Clear
        </button>
      </div>
    </div>
  );
};

export default BulkOrderActions;
