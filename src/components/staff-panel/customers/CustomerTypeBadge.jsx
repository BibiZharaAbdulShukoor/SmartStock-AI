export default function CustomerTypeBadge({ type = "Regular" }) {
  const colors = {
    VIP: "bg-[#f3ead5] text-[#8a6b35]",
    Premium: "bg-[#e9ede5] text-[#52684d]",
    Regular: "bg-[#f3f1ec] text-[#716b60]",
    New: "bg-[#f7eee5] text-[#956c48]",
  };

  return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${colors[type] || colors.Regular}`}>{type}</span>;
}
