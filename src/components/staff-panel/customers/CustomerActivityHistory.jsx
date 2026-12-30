export default function CustomerActivityHistory({ activities = [] }) {
  const sorted = [...activities].sort(
    (a, b) =>
      new Date(b.date || b.createdAt || 0) -
      new Date(a.date || a.createdAt || 0)
  );

  return (
    <section className="rounded-xl border border-[var(--border)] p-4">
      <h3 className="mb-3 font-semibold">
        Recent Activity ({sorted.length})
      </h3>

      {sorted.map((item, index) => (
        <div
          key={item.id || index}
          className="border-t border-[var(--border)] py-3"
        >
          <p className="text-sm font-medium">
            {item.title || item.action || item.type || "Customer activity"}
          </p>
          <p className="text-xs text-[var(--text-secondary)]">
            {item.description || item.date || item.createdAt || ""}
          </p>
        </div>
      ))}

      {sorted.length === 0 && (
        <p className="text-sm text-[var(--text-secondary)]">
          No activity recorded.
        </p>
      )}
    </section>
  );
}