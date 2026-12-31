export default function CustomerStatusBadge({ status = "Active" }) {
  const colors = {
    Active: "bg-[#e9ede5] text-[#52684d]",
    Pending: "bg-[#f3ead5] text-[#8a6b35]",
    Inactive: "bg-[#f3f1ec] text-[#716b60]",
    Blocked: "bg-[#f7e8e5] text-[#9a5548]",
  };

  return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${colors[status] || colors.Inactive}`}>{status}</span>;
}
