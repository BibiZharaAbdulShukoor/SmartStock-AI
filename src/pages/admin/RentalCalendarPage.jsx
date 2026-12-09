import { useState } from "react";
import { Link } from "react-router-dom";
import { panel, light } from "../../components/rentals/RentalUI";

export default function RentalCalendarPage() {
  const [month, setMonth] = useState(new Date(2026, 11, 1));

  const year = month.getFullYear(),
    m = month.getMonth(),
    offset = new Date(year, m, 1).getDay(),
    days = new Date(year, m + 1, 0).getDate();

  const events = {
    2: "Royal Evening Gown",
    5: "Party Dress · Return",
    10: "Bridal Gown · Pending",
    15: "White Bridal Gown",
    18: "Lavender Dress · Return",
    22: "Golden Party Dress",
  };

  const cells = [
    ...Array(offset).fill(0),
    ...Array.from({ length: days }, (_, i) => i + 1),
  ];

  return (
    <section
      className={`${panel} !bg-[var(--surface)] !backdrop-blur-none p-5`}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-3xl font-bold text-[var(--heading)]">
            Reservations Calendar
          </h1>

          <p className="text-sm text-[var(--text-secondary)]">
            Monthly view of reservations and return dates.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setMonth(new Date(year, m - 1, 1))}
            className={light}
          >
            ‹
          </button>

          <b className="self-center text-[var(--heading)]">
            {month.toLocaleDateString("en-US", {
              month: "long",
              year: "numeric",
            })}
          </b>

          <button
            onClick={() => setMonth(new Date(year, m + 1, 1))}
            className={light}
          >
            ›
          </button>

          <Link to="/admin/rentals" className={light}>
            Back
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-xs font-bold text-[var(--primary)]">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((x) => (
          <div className="py-2" key={x}>
            {x}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {cells.map((d, i) => (
          <div
            key={i}
            className="min-h-24 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2 text-[var(--heading)]"
          >
            {d > 0 && (
              <>
                <b className="text-xs">{d}</b>

                {events[d] && (
                  <p className="mt-2 rounded bg-[var(--light-beige)] p-1 text-[10px] text-[var(--primary)]">
                    {events[d]}
                  </p>
                )}
              </>
            )}
          </div>
        ))}
      </div>

      <p className="mt-4 text-xs text-[var(--text-secondary)]">
        Sample calendar preview. Live availability checking will be connected in
        phase two.
      </p>
    </section>
  );
}
