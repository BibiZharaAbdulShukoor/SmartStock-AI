import { reportTableRows } from "../../data/reportData";
export default function ReportTable({ rows = reportTableRows }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow)]">
      <div className="border-b border-[var(--border)] p-4">
        <h2 className="font-bold text-[var(--heading)]">Detailed Report</h2>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          Recent sales and rental transactions
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[650px] text-left text-sm">
          <thead className="bg-[var(--background)] text-xs uppercase text-[var(--text-secondary)]">
            <tr>
              {[
                "Reference",
                "Customer",
                "Type",
                "Amount",
                "Status",
                "Date",
              ].map((x) => (
                <th key={x} className="px-4 py-3 font-semibold">
                  {x}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {rows.map((row) => (
              <tr key={row.id} className="hover:bg-[var(--background)]">
                {[row.id, row.customer, row.type, row.amount].map((x, i) => (
                  <td
                    key={i}
                    className="px-4 py-3 font-medium text-[var(--heading)]"
                  >
                    {x}
                  </td>
                ))}
                <td className="px-4 py-3">
                  <span className="rounded-full bg-[var(--light-beige)] px-2.5 py-1 text-xs font-semibold text-[var(--primary)]">
                    {row.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs text-[var(--text-secondary)]">
                  {row.date}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
