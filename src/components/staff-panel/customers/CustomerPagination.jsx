export default function CustomerPagination({ page, pageCount, pageSize, onPageChange, onPageSizeChange }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <select value={pageSize} onChange={e => onPageSizeChange(e.target.value)} className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm">
        {["5","10","20","50"].map(x => <option key={x}>{x}</option>)}
      </select>
      <div className="flex items-center gap-3 text-sm">
        <button disabled={page <= 1} onClick={() => onPageChange(page-1)} className="rounded-lg border px-3 py-2 disabled:opacity-40">Previous</button>
        <span>Page {page} of {pageCount}</span>
        <button disabled={page >= pageCount} onClick={() => onPageChange(page+1)} className="rounded-lg border px-3 py-2 disabled:opacity-40">Next</button>
      </div>
    </div>
  );
}
