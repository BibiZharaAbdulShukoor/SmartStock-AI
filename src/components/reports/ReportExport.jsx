import { reportTableRows, summaryByPeriod } from "../../data/reportData";

export function exportReport(format, period) {
  const summary = summaryByPeriod[period] || summaryByPeriod["30 Days"];
  if (format === "csv") {
    const rows = [
      ["Metric", "Value", "Growth"],
      ...summary.map((x) => [x.title, x.value, x.growth]),
      [],
      ["Reference", "Customer", "Type", "Amount", "Status", "Date"],
      ...reportTableRows.map((x) => [
        x.id,
        x.customer,
        x.type,
        x.amount,
        x.status,
        x.date,
      ]),
    ];
    const csv = rows
      .map((row) =>
        row
          .map((cell) => `"${String(cell ?? "").replaceAll('"', '""')}"`)
          .join(","),
      )
      .join("\n");
    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `smartstock-report-${period.toLowerCase().replaceAll(" ", "-")}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    return;
  }
  window.print();
}
export default function ReportExport() {
  return null;
}
