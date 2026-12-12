// Export customer information as a CSV file
export const exportCustomersToCSV = (customers) => {
  const headers = [
    "Customer ID",
    "Name",
    "Email",
    "Phone",
    "Status",
    "Segment",
    "Total Orders",
    "Total Spent",
    "Join Date",
  ];

  const rows = customers.map((customer) => [
    customer.id,
    customer.name,
    customer.email,
    customer.phone,
    customer.status,
    customer.segment,
    customer.totalOrders,
    customer.totalSpent,
    customer.joinDate,
  ]);

  const escapeCSV = (value) =>
    '"' + String(value ?? "").replace(/"/g, '""') + '"';

  const csvContent = [
    headers.map(escapeCSV).join(","),
    ...rows.map((row) => row.map(escapeCSV).join(",")),
  ].join("\r\n");

  const blob = new Blob(["\uFEFF" + csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "SmartStock-Customers.csv";

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
};