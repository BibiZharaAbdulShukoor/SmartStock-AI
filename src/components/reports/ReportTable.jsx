export default function ReportTable({ rows = [] }) {
  const columns = [
    "Reference",
    "Customer",
    "Type",
    "Amount",
    "Category / Dress",
    "Payment",
    "Status",
    "Date",
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow)]">
      <div className="border-b border-[var(--border)] p-4">
        <h2 className="font-bold text-[var(--heading)]">Detailed Report</h2>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          Live sales and rental records · {rows.length} records
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-[var(--background)] text-xs uppercase text-[var(--text-secondary)]">
            <tr>
              {columns.map((x) => (
                <th key={x} className="px-4 py-3 font-semibold">
                  {x}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {rows.length ? (
              rows.map((row) => (
                <tr
                  key={`${row.type}-${row.id}`}
                  className="hover:bg-[var(--background)]"
                >
                  <td className="px-4 py-3 font-medium text-[var(--heading)]">
                    {row.id}
                  </td>
                  <td className="px-4 py-3 font-medium text-[var(--heading)]">
                    {row.customer}
                  </td>
                  <td className="px-4 py-3 text-[var(--heading)]">
                    {row.type}
                  </td>
                  <td className="px-4 py-3 font-medium text-[var(--heading)]">
                    {row.amount}
                  </td>
                  <td className="px-4 py-3 text-[var(--heading)]">
                    {row.category || "—"}
                  </td>
                  <td className="px-4 py-3 text-[var(--heading)]">
                    {row.payment || "—"}
                  </td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-[var(--light-beige)] px-2.5 py-1 text-xs font-semibold text-[var(--primary)]">
                      {row.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-[var(--text-secondary)]">
                    {row.date}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={8}
                  className="px-4 py-8 text-center text-sm text-[var(--text-secondary)]"
                >
                  No records match the selected filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
