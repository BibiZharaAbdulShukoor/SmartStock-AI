export default function StaffLoading() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="h-16 rounded-2xl bg-[var(--light-beige)]" />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="h-28 rounded-2xl bg-[var(--light-beige)]"
          />
        ))}
      </div>

      <div className="h-80 rounded-2xl bg-[var(--light-beige)]" />
    </div>
  );
}
