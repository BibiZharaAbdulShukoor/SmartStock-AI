import { Download, FileSpreadsheet } from "lucide-react";

export function exportStaffCSV(staff) {
  const headers = [
    "Name",
    "Email",
    "Phone",
    "Role",
    "Department",
    "Status",
    "Join Date",
  ];

  const rows = staff.map((person) => [
    person.name,
    person.email,
    person.phone,
    person.role,
    person.department,
    person.status,
    person.joinDate,
  ]);

  const escapeCSV = (value) => `"${String(value ?? "").replace(/"/g, '""')}"`;

  const csv = [
    headers.map(escapeCSV).join(","),
    ...rows.map((row) => row.map(escapeCSV).join(",")),
  ].join("\n");

  const blob = new Blob(["\uFEFF" + csv], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "smartstock-staff-report.csv";
  link.click();

  URL.revokeObjectURL(url);
}

export default function StaffReport({ staff }) {
  return (
    <button
      onClick={() => exportStaffCSV(staff)}
      className="flex w-full items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-left text-xs font-semibold text-[var(--heading)] transition hover:bg-[var(--light-beige)]"
    >
      <FileSpreadsheet size={17} className="text-[var(--primary)]" />
      <span className="flex-1">Export Staff Report</span>
      <Download size={15} />
    </button>
  );
}
