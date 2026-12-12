import SummaryCard from "./SummaryCard";

export default function ReportSummary({ items }) {
  return (
    <section
      aria-label="Analytics summary"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {items.map((item) => (
        <SummaryCard key={item.title} item={item} />
      ))}
    </section>
  );
}
