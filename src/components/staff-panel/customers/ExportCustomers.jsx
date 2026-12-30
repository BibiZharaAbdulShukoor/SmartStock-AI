export default function ExportCustomers({ customers = [] }) {
  const exportCsv = () => {
    const columns = ["id", "name", "email", "phone", "address", "type", "status", "orders", "spent"];
    const escape = value => `"${String(value ?? "").replace(/"/g, '""')}"`;
    const rows = [
      columns,
      ...customers.map(c => [
        c.id, c.name, c.email, c.phone, c.address,
        c.type || c.segment, c.status,
        c.orders ?? c.totalOrders,
        c.spent ?? c.totalSpent
      ])
    ];
    const csv = rows.map(row => row.map(escape).join(",")).join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "staff-customers.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <button onClick={exportCsv} className="rounded-xl border border-[var(--border)] px-4 py-2 text-sm">
      Export CSV
    </button>
  );
}
