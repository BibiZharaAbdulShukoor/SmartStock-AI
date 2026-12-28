import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";
import { getRentals } from "../../services/staffService";
import StaffPageHeader from "../../components/staff-panel/common/StaffPageHeader";
import StatusBadge from "../../components/staff-panel/common/StatusBadge";

function dateKey(value) {
  if (!value) return "";
  return String(value).slice(0, 10);
}

function formatDate(value) {
  if (!value) return "-";
  const date = new Date(`${dateKey(value)}T12:00:00`);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

export default function StaffRentalCalendarPage() {
  const [rentals] = useState(() => getRentals());
  const [month, setMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [selectedDate, setSelectedDate] = useState(() => dateKey(new Date().toISOString()));

  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const firstDay = new Date(year, monthIndex, 1);
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const offset = (firstDay.getDay() + 6) % 7;

  const events = useMemo(() => {
    const result = {};
    rentals.forEach((rental) => {
      const pickup = dateKey(rental.pickupDate);
      const returned = dateKey(rental.returnDate);

      if (pickup) {
        result[pickup] ||= [];
        result[pickup].push({ ...rental, eventType: "Pickup" });
      }

      if (returned) {
        result[returned] ||= [];
        result[returned].push({ ...rental, eventType: "Expected return" });
      }
    });
    return result;
  }, [rentals]);

  const selectedEvents = events[selectedDate] || [];
  const monthLabel = month.toLocaleDateString(undefined, { month: "long", year: "numeric" });
  const today = dateKey(new Date().toISOString());

  function moveMonth(amount) {
    setMonth((current) => new Date(current.getFullYear(), current.getMonth() + amount, 1));
  }

  return (
    <>
      <StaffPageHeader
        title="Rental Calendar"
        subtitle="View assigned pickup schedules and expected dress returns."
        action={
          <div className="flex flex-wrap items-center gap-2">
            <Link to="/staff/rentals" className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--heading)] transition hover:bg-[var(--light-beige)]">
              Back to My Rentals
            </Link>
          <button
            onClick={() => {
              const now = new Date();
              setMonth(new Date(now.getFullYear(), now.getMonth(), 1));
              setSelectedDate(dateKey(now.toISOString()));
            }}
            className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-semibold text-[var(--heading)]"
          >
            Today
          </button>
          </div>
        }
      />

      <div className="grid gap-5 xl:grid-cols-[1.5fr_1fr]">
        <section className="card p-4 sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-3">
            <button onClick={() => moveMonth(-1)} className="rounded-lg border border-[var(--border)] p-2" aria-label="Previous month">
              <ChevronLeft size={20} />
            </button>
            <h2 className="text-lg font-bold text-[var(--heading)]">{monthLabel}</h2>
            <button onClick={() => moveMonth(1)} className="rounded-lg border border-[var(--border)] p-2" aria-label="Next month">
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-[var(--text-secondary)] sm:gap-2">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
              <div key={day} className="py-2">{day}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1 sm:gap-2">
            {Array.from({ length: offset }, (_, i) => (
              <div key={`empty-${i}`} className="min-h-20 rounded-xl bg-[var(--background)]/40 sm:min-h-24" />
            ))}

            {Array.from({ length: daysInMonth }, (_, i) => {
              const day = i + 1;
              const key = `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
              const dayEvents = events[key] || [];
              const active = selectedDate === key;

              return (
                <button
                  key={key}
                  onClick={() => setSelectedDate(key)}
                  className={`min-h-20 rounded-xl border p-1.5 text-left transition sm:min-h-24 sm:p-2 ${
                    active
                      ? "border-[var(--primary)] bg-[var(--light-beige)]"
                      : "border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--background)]"
                  }`}
                >
                  <span className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${
                    key === today ? "bg-[var(--primary)] text-white" : "text-[var(--heading)]"
                  }`}>
                    {day}
                  </span>
                  <div className="mt-1 space-y-1">
                    {dayEvents.slice(0, 2).map((event, index) => (
                      <span
                        key={`${event.id}-${event.eventType}-${index}`}
                        className={`block truncate rounded px-1 py-0.5 text-[9px] font-semibold sm:text-[10px] ${
                          event.eventType === "Pickup"
                            ? "bg-[var(--light-beige)] text-[var(--heading)]"
                            : "bg-[var(--background)] text-[var(--primary)]"
                        }`}
                      >
                        {event.eventType}
                      </span>
                    ))}
                    {dayEvents.length > 2 && (
                      <span className="block text-[9px] text-[var(--text-secondary)]">+{dayEvents.length - 2} more</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap gap-4 border-t border-[var(--border)] pt-4 text-xs text-[var(--text-secondary)]">
            <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-[var(--primary)]" /> Pickup</span>
            <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-[var(--secondary)]" /> Expected return</span>
          </div>
        </section>

        <section className="card p-4 sm:p-6">
          <div className="flex items-center gap-2">
            <CalendarDays size={19} className="text-[var(--primary)]" />
            <h2 className="font-bold text-[var(--heading)]">Schedule for {formatDate(selectedDate)}</h2>
          </div>

          {selectedEvents.length ? (
            <div className="mt-4 space-y-3">
              {selectedEvents.map((rental, index) => (
                <article key={`${rental.id}-${rental.eventType}-${index}`} className="rounded-xl border border-[var(--border)] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[var(--primary)]">{rental.eventType}</span>
                    <StatusBadge status={rental.status} />
                  </div>
                  <h3 className="mt-2 font-semibold text-[var(--heading)]">{rental.dress || rental.dressName || "Dress"}</h3>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">{rental.customer || rental.customerName || "Customer"}</p>
                  <p className="mt-2 text-xs text-[var(--text-secondary)]">Rental #{rental.id || rental.rentalId}</p>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-5 rounded-xl bg-[var(--background)] px-4 py-10 text-center">
              <CalendarDays size={30} className="mx-auto text-[var(--text-secondary)]" />
              <p className="mt-3 font-semibold text-[var(--heading)]">No scheduled rentals</p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">There are no pickups or expected returns on this date.</p>
            </div>
          )}
        </section>
      </div>

      <section className="card mt-5 p-4 sm:p-6">
        <h2 className="font-bold text-[var(--heading)]">Upcoming schedule</h2>
        <div className="mt-3 divide-y divide-[var(--border)]">
          {rentals
            .flatMap((rental) => [
              { ...rental, eventType: "Pickup", eventDate: rental.pickupDate },
              { ...rental, eventType: "Expected return", eventDate: rental.returnDate },
            ])
            .filter((event) => event.eventDate && dateKey(event.eventDate) >= today)
            .sort((a, b) => dateKey(a.eventDate).localeCompare(dateKey(b.eventDate)))
            .slice(0, 8)
            .map((event, index) => (
              <button
                key={`${event.id}-${event.eventType}-${index}`}
                onClick={() => {
                  const value = dateKey(event.eventDate);
                  const date = new Date(`${value}T12:00:00`);
                  setMonth(new Date(date.getFullYear(), date.getMonth(), 1));
                  setSelectedDate(value);
                }}
                className="flex w-full flex-wrap items-center justify-between gap-3 py-3 text-left"
              >
                <span>
                  <span className="block text-sm font-semibold text-[var(--heading)]">{event.dress || event.dressName || "Dress"} Â· {event.eventType}</span>
                  <span className="mt-1 block text-xs text-[var(--text-secondary)]">{event.customer || event.customerName || "Customer"}</span>
                </span>
                <span className="text-sm font-semibold text-[var(--primary)]">{formatDate(event.eventDate)}</span>
              </button>
            ))}
          {!rentals.length && <p className="py-5 text-sm text-[var(--text-secondary)]">No rentals are assigned to your account yet.</p>}
        </div>
      </section>
    </>
  );
}
