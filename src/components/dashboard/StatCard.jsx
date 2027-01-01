import { Link } from "react-router-dom";

function StatCard({ title, value, description, icon: Icon, to }) {
  const content = (
    <>
      <style>
        {`
          @keyframes statCardEnter {
            from {
              opacity: 0;
              transform: translateY(14px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes statWaveMove {
            0% {
              transform: translateX(0);
            }
            50% {
              transform: translateX(-12px);
            }
            100% {
              transform: translateX(0);
            }
          }

          @keyframes statIconFloat {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-3px);
            }
          }

          .stat-card {
            animation: statCardEnter 650ms ease both;
            transition:
              transform 350ms ease,
              box-shadow 350ms ease,
              border-color 350ms ease;
          }

          .stat-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 12px 28px color-mix(in srgb, var(--primary) 16%, transparent);
            border-color: var(--primary);
          }

          .stat-card:hover .stat-icon {
            animation: statIconFloat 1.5s ease-in-out infinite;
          }

          .stat-wave {
            animation: statWaveMove 5s ease-in-out infinite;
          }

          .stat-wave-delayed {
            animation: statWaveMove 7s ease-in-out infinite reverse;
          }

          @media (prefers-reduced-motion: reduce) {
            .stat-card,
            .stat-wave,
            .stat-wave-delayed,
            .stat-icon {
              animation: none !important;
              transition: none !important;
            }
          }
        `}
      </style>

      <div
        className="stat-card relative flex h-[145px] min-w-0 flex-col overflow-hidden rounded-2xl border p-3.5 sm:p-4"
        style={{
          backgroundColor: "var(--surface)",
          borderColor: "var(--border)",
          boxShadow: "var(--shadow)",
          animationDelay: "80ms",
        }}
      >
        {/* Soft Background Glow */}
        <div
          className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full blur-2xl"
          style={{
            backgroundColor: "var(--primary)",
            opacity: 0.08,
          }}
        />

        {/* Icon */}
        <div
          className="stat-icon relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
          style={{
            backgroundColor: "var(--light-beige)",
            color: "var(--primary)",
          }}
        >
          {Icon && <Icon size={23} strokeWidth={1.9} />}
        </div>

        {/* Text Content */}
        <div className="relative z-10 mt-3 min-w-0">
          <p
            className="truncate text-[11px] font-medium leading-tight sm:text-xs"
            style={{ color: "var(--text-secondary)" }}
          >
            {title}
          </p>

          <h3
            className="mt-1.5 truncate text-[23px] font-bold leading-none tracking-tight sm:text-[25px]"
            style={{ color: "var(--heading)" }}
          >
            {value}
          </h3>

          <p
            className="mt-1.5 truncate text-[9px] font-medium sm:text-[10px]"
            style={{ color: "var(--primary)" }}
          >
            {description}
          </p>
        </div>

        {/* Animated Decorative Waves */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[48px] overflow-hidden">
          <svg
            viewBox="0 0 300 65"
            preserveAspectRatio="none"
            className="absolute bottom-0 h-full w-[115%]"
            fill="none"
          >
            <path
              className="stat-wave"
              d="M0 43 C45 25 65 55 110 38 C155 20 180 50 220 31 C255 15 275 24 300 8 V65 H0 Z"
              fill="var(--primary)"
              opacity="0.09"
            />

            <path
              className="stat-wave-delayed"
              d="M0 52 C40 38 70 60 115 45 C160 30 190 52 230 39 C265 28 280 34 300 22 V65 H0 Z"
              fill="var(--primary)"
              opacity="0.13"
            />

            <path
              className="stat-wave"
              d="M0 60 C50 48 75 62 120 53 C165 43 190 58 235 48 C265 42 285 48 300 40 V65 H0 Z"
              fill="var(--primary)"
              opacity="0.18"
            />
          </svg>
        </div>
      </div>
    </>
  );

  if (to) {
    return (
      <Link
        to={to}
        className="block min-w-0 rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
        aria-label={`${title}: ${value}. ${description}`}
      >
        {content}
      </Link>
    );
  }

  return content;
}

export default StatCard;
