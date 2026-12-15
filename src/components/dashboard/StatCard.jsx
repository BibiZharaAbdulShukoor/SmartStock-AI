import { Link } from "react-router-dom";

function StatCard({ title, value, description, icon: Icon, to }) {
  const content = (
    <div
      className="relative flex h-[82px] min-w-0 items-center gap-3 overflow-hidden rounded-xl border px-3 py-2 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
      style={{
        backgroundColor: "var(--surface)",
        borderColor: "var(--border)",
        boxShadow: "var(--shadow)",
      }}
    >
      <div
        className="pointer-events-none absolute -bottom-5 -right-4 h-14 w-14 rotate-45"
        style={{ backgroundColor: "var(--light-beige)" }}
      />

      <div
        className="relative flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full"
        style={{
          backgroundColor: "var(--light-beige)",
          color: "var(--primary)",
        }}
      >
        {Icon && <Icon size={21} strokeWidth={1.8} />}
      </div>

      <div className="relative min-w-0 flex-1">
        <p className="truncate text-[10px] font-medium leading-tight" style={{ color: "var(--text-secondary)" }}>
          {title}
        </p>

        <h3 className="mt-1 truncate text-[22px] font-bold leading-none" style={{ color: "var(--heading)" }}>
          {value}
        </h3>

        <p className="mt-1 truncate text-[9px] leading-tight" style={{ color: "var(--text-secondary)" }}>
          {description}
        </p>
      </div>
    </div>
  );

  if (to) {
    return (
      <Link
        to={to}
        className="block min-w-0 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
        aria-label={`${title}: ${value}. ${description}`}
      >
        {content}
      </Link>
    );
  }

  return content;
}

export default StatCard;

