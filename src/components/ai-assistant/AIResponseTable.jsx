export default function AIResponseTable({
  rows = [],
  title = "Low Stock Dresses",
}) {
  if (!rows.length) return null;

  return (
    <div className="my-3 overflow-hidden rounded-xl border border-[var(--border)]">
      <div className="bg-[var(--light-beige)] px-3 py-2 text-xs font-bold text-[var(--heading)]">
        {title}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[350px] text-left text-xs">
          <thead className="bg-[var(--sidebar)] text-[var(--heading)]">
            <tr>
              <th className="px-3 py-2">Dress Name</th>
              <th className="px-3 py-2">Current Stock</th>
              <th className="px-3 py-2">Status</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row, index) => (
              <tr
                key={`${row.name}-${index}`}
                className="border-t border-[var(--border)] bg-[var(--surface)]"
              >
                <td className="px-3 py-2 font-medium text-[var(--heading)]">
                  {row.name}
                </td>

                <td className="px-3 py-2 text-[var(--heading)]">
                  {row.stock} left
                </td>

                <td className="px-3 py-2">
                  <span
                    className={`rounded-full px-2 py-1 text-[10px] font-semibold ${
                      row.stock <= 5
                        ? "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300"
                        : "bg-[var(--light-beige)] text-[var(--primary)]"
                    }`}
                  >
                    {row.stock <= 5 ? "Low Stock" : "Watch Stock"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
