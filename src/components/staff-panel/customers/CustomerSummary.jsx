import CustomerSummaryCard from "./CustomerSummaryCard";

export default function CustomerSummary({ items = [] }) {
  return (
    <section aria-label="Customer summary" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => <CustomerSummaryCard key={item.label} item={item} />)}
    </section>
  );
}
