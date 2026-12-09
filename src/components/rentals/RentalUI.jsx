import { useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  Plus,
  Shirt,
  Clock3,
  DollarSign,
  BarChart3,
  Star,
  CalendarPlus,
  CornerUpLeft,
  FileDown,
  Search,
  SlidersHorizontal,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { trends } from "../../data/rentals";

// Shared Theme Styles
export const panel =
  "rounded-2xl border border-[var(--border)] !bg-[var(--surface)] !backdrop-blur-none shadow-[var(--shadow)] transition-all duration-300";

export const input =
  "w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--heading)] outline-none transition-all duration-300 focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/20";

export const gold =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-3 text-sm font-semibold text-[var(--surface)] transition-all duration-300 hover:bg-[var(--primary-hover)]";

export const light =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm font-semibold text-[var(--heading)] transition-all duration-300 hover:bg-[var(--light-beige)]";

export const statusColor = (s) =>
  ({
    Active: "bg-[var(--light-beige)] text-[var(--primary)]",
    Completed: "bg-[var(--light-beige)] text-[var(--primary)]",
    Returned: "bg-[var(--soft-gold)] text-[var(--heading)]",
    Pending: "bg-[var(--light-beige)] text-[var(--heading)]",
    Confirmed: "bg-[var(--light-beige)] text-[var(--primary)]",
    Overdue: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300",
    Cancelled: "bg-[var(--background)] text-[var(--text-secondary)]",
  })[s] || "bg-[var(--light-beige)] text-[var(--heading)]";

// Rental Header
export function RentalHeader() {
  return (
    <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex items-start gap-3">
        <div className="rounded-2xl bg-[var(--light-beige)] p-3 text-[var(--primary)]">
          <CalendarDays size={30} />
        </div>

        <div>
          <h1 className="font-serif text-3xl font-bold text-[var(--heading)] md:text-4xl">
            Reservations &amp; Rentals
          </h1>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Manage dress reservations and rentals with ease.
          </p>
        </div>
      </div>

      <div className="flex gap-2">
        <Link to="/admin/rentals/calendar" className={light}>
          <CalendarDays size={17} />
          View Calendar
        </Link>

        <Link to="/admin/rentals/new" className={gold}>
          <Plus size={18} />
          New Reservation
        </Link>
      </div>
    </div>
  );
}

// Rental Summary
export function RentalSummary() {
  const data = [
    ["Total Reservations", "482", "+12%", CalendarDays],
    ["Active Rentals", "320", "+10%", Shirt],
    ["Upcoming Returns", "87", "-5%", Clock3],
    ["Total Rental Revenue", "$68,750", "+18%", DollarSign],
  ];

  return (
    <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {data.map(([a, b, c, I], i) => (
        <div key={a} className={`${panel} flex items-center gap-4 p-4`}>
          <div
            className={`flex h-16 w-16 items-center justify-center rounded-full ${
              [
                "bg-[var(--light-beige)] text-[var(--primary)]",
                "bg-[var(--soft-gold)] text-[var(--primary)]",
                "bg-[var(--light-beige)] text-[var(--primary)]",
                "bg-[var(--soft-gold)] text-[var(--primary)]",
              ][i]
            }`}
          >
            <I size={30} />
          </div>

          <div>
            <p className="text-sm text-[var(--text-secondary)]">{a}</p>

            <p className="font-serif text-2xl font-bold text-[var(--heading)]">
              {b}
            </p>

            <p
              className={`text-xs font-semibold ${
                c.startsWith("+")
                  ? "text-[var(--primary)]"
                  : "text-red-600 dark:text-red-400"
              }`}
            >
              {c.startsWith("+") ? "↑" : "↓"} {c}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

// Rental Charts
export function RentalCharts({ onStatus }) {
  const [range, setRange] = useState("30 Days");

  const data = trends[range].map(([label, value]) => ({
    label,
    value,
  }));

  const pie = [
    { name: "Active", value: 66, color: "var(--primary)" },
    { name: "Pending", value: 18, color: "var(--champagne)" },
    { name: "Completed", value: 12, color: "var(--soft-gold)" },
    { name: "Overdue", value: 4, color: "#c66b63" },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 2xl:grid-cols-[1.8fr_1fr]">
      <section className={`${panel} p-4`}>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 font-serif text-lg font-bold text-[var(--heading)]">
            <BarChart3 className="text-[var(--primary)]" />
            Rental Trends
          </h2>

          <div className="flex gap-1">
            {Object.keys(trends).map((x) => (
              <button
                key={x}
                onClick={() => setRange(x)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs transition-all duration-300 ${
                  range === x
                    ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--surface)]"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--heading)] hover:bg-[var(--light-beige)]"
                }`}
              >
                {x}
              </button>
            ))}
          </div>
        </div>

        <div className="h-[230px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
            >
              <CartesianGrid stroke="var(--border)" vertical={false} />

              <XAxis
                dataKey="label"
                tick={{
                  fontSize: 11,
                  fill: "var(--text-secondary)",
                }}
              />

              <YAxis
                tick={{
                  fontSize: 11,
                  fill: "var(--text-secondary)",
                }}
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: "12px",
                  color: "var(--heading)",
                }}
                labelStyle={{ color: "var(--heading)" }}
                itemStyle={{ color: "var(--heading)" }}
              />

              <Bar
                dataKey="value"
                fill="var(--primary)"
                radius={[7, 7, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className={`${panel} p-4`}>
        <h2 className="mb-2 flex items-center gap-2 font-serif text-lg font-bold text-[var(--heading)]">
          <Star className="fill-[var(--primary)] text-[var(--primary)]" />
          Rental Status
        </h2>

        <div className="flex items-center gap-2">
          <div className="h-[210px] min-w-0 flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pie}
                  dataKey="value"
                  innerRadius={55}
                  outerRadius={88}
                  onClick={(x) => onStatus(x.name)}
                >
                  {pie.map((x) => (
                    <Cell key={x.name} fill={x.color} />
                  ))}
                </Pie>

                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderRadius: "12px",
                    color: "var(--heading)",
                  }}
                  labelStyle={{ color: "var(--heading)" }}
                  itemStyle={{ color: "var(--heading)" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="w-28 space-y-3">
            {pie.map((x) => (
              <button
                key={x.name}
                onClick={() => onStatus(x.name)}
                className="flex w-full justify-between text-xs text-[var(--heading)]"
              >
                <span>{x.name}</span>
                <b>{x.value}%</b>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// Quick Actions
export function QuickActions({ onReturn, onExtend, onExport }) {
  return (
    <section className={`${panel} p-4`}>
      <h2 className="mb-3 font-serif text-lg font-bold text-[var(--heading)]">
        ⚡ Quick Actions
      </h2>

      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        <Link to="/admin/rentals/new" className={light}>
          <CalendarPlus size={18} />
          New Reservation
        </Link>

        <button onClick={onReturn} className={light}>
          <CornerUpLeft size={18} />
          Process Return
        </button>

        <button onClick={onExtend} className={light}>
          <Clock3 size={18} />
          Extend Rental
        </button>

        <button onClick={onExport} className={light}>
          <FileDown size={18} />
          Export Rentals
        </button>
      </div>
    </section>
  );
}

// Rental Filters
export function RentalFilters({
  search,
  setSearch,
  status,
  setStatus,
  sort,
  setSort,
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-2">
      <div className="flex flex-col gap-2 xl:flex-row">
        <div className="relative flex-1">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
          />

          <input
            className={input + " pl-9"}
            placeholder="Search rentals..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          className={input + " xl:max-w-[150px]"}
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          {[
            "All Status",
            "Pending",
            "Confirmed",
            "Active",
            "Returned",
            "Completed",
            "Overdue",
            "Cancelled",
          ].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>

        <select
          className={input + " xl:max-w-[190px]"}
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          {[
            "Newest First",
            "Oldest First",
            "Return Date",
            "Highest Fee",
            "Lowest Fee",
            "Customer A–Z",
          ].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>

        <button onClick={() => setOpen(!open)} className={light}>
          <SlidersHorizontal size={17} />
          Filter
        </button>
      </div>

      {open && (
        <div className="grid gap-3 rounded-xl border border-[var(--border)] bg-[var(--light-beige)] p-3 sm:grid-cols-3">
          <label className="text-xs text-[var(--heading)]">
            Pickup from
            <input type="date" className={input + " mt-1"} />
          </label>

          <label className="text-xs text-[var(--heading)]">
            Return before
            <input type="date" className={input + " mt-1"} />
          </label>

          <button
            onClick={() => {
              setSearch("");
              setStatus("All Status");
              setSort("Newest First");
              setOpen(false);
            }}
            className={light + " self-end"}
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}

// Rental Table
export function RentalTable({ rows, selected, setSelected, onDelete }) {
  const all = rows.length > 0 && rows.every((x) => selected.includes(x.id));

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[1100px] text-left text-sm text-[var(--heading)]">
        <thead className="bg-[var(--light-beige)] text-xs text-[var(--heading)]">
          <tr>
            <th className="p-3">
              <input
                type="checkbox"
                checked={all}
                onChange={(e) =>
                  setSelected(e.target.checked ? rows.map((x) => x.id) : [])
                }
              />
            </th>

            {[
              "Customer",
              "Dress Image",
              "Dress Name",
              "Reservation Date",
              "Rental Period",
              "Return Date",
              "Status",
              "Total Fee",
              "Actions",
            ].map((x) => (
              <th key={x} className="p-3">
                {x}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((r) => (
            <tr
              key={r.id}
              className="border-t border-[var(--border)] transition-colors hover:bg-[var(--light-beige)]"
            >
              <td className="p-3">
                <input
                  type="checkbox"
                  checked={selected.includes(r.id)}
                  onChange={() =>
                    setSelected((s) =>
                      s.includes(r.id)
                        ? s.filter((x) => x !== r.id)
                        : [...s, r.id],
                    )
                  }
                />
              </td>

              <td className="p-3">
                <div className="flex items-center gap-2">
                  <img src={r.avatar} className="h-8 w-8 rounded-full" alt="" />
                  {r.customer}
                </div>
              </td>

              <td className="p-3">
                <img
                  src={r.image}
                  className="h-10 w-12 rounded-lg object-cover"
                  alt={r.dress}
                />
              </td>

              <td className="p-3">{r.dress}</td>

              <td className="p-3 whitespace-nowrap">{r.reservationDate}</td>

              <td className="p-3">{r.duration} days</td>

              <td className="p-3 whitespace-nowrap">{r.returnDate}</td>

              <td className="p-3">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${statusColor(r.status)}`}
                >
                  {r.status}
                </span>
              </td>

              <td className="p-3 font-semibold">${r.fee.toFixed(2)}</td>

              <td className="p-3">
                <div className="flex gap-1">
                  <Link
                    title="View"
                    to={`/admin/rentals/${r.id}`}
                    className="rounded-lg bg-[var(--light-beige)] p-2 text-[var(--primary)] transition-colors hover:bg-[var(--soft-gold)]"
                  >
                    <Eye size={16} />
                  </Link>

                  <Link
                    title="Edit"
                    to={`/admin/rentals/${r.id}/edit`}
                    className="rounded-lg bg-[var(--light-beige)] p-2 text-[var(--primary)] transition-colors hover:bg-[var(--soft-gold)]"
                  >
                    <Pencil size={16} />
                  </Link>

                  <button
                    title="Cancel"
                    onClick={() => onDelete(r)}
                    className="rounded-lg bg-red-100 p-2 text-red-600 transition-colors hover:bg-red-200 dark:bg-red-900/30 dark:text-red-300 dark:hover:bg-red-900/50"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {rows.length === 0 && (
        <p className="p-10 text-center text-sm text-[var(--text-secondary)]">
          No reservations found.
        </p>
      )}
    </div>
  );
}

// Rental Pagination
export function RentalPagination({ page, setPage, size, setSize, total }) {
  const pages = Math.max(1, Math.ceil(total / size));

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] px-4 py-3 text-sm text-[var(--heading)]">
      <span>
        Showing {total ? (page - 1) * size + 1 : 0}–
        {Math.min(page * size, total)} of {total} reservations
      </span>

      <div className="flex flex-wrap gap-1">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className={light}
        >
          Previous
        </button>

        {Array.from({ length: pages }, (_, i) => i + 1)
          .slice(0, 5)
          .map((n) => (
            <button
              key={n}
              onClick={() => setPage(n)}
              className={`h-10 min-w-10 rounded-lg border transition-all duration-300 ${
                page === n
                  ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--surface)]"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--heading)] hover:bg-[var(--light-beige)]"
              }`}
            >
              {n}
            </button>
          ))}

        <button
          disabled={page === pages}
          onClick={() => setPage(page + 1)}
          className={light}
        >
          Next ›
        </button>

        <select
          value={size}
          onChange={(e) => {
            setSize(+e.target.value);
            setPage(1);
          }}
          className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2 text-[var(--heading)] outline-none"
        >
          <option value="5">5 / page</option>
          <option value="10">10 / page</option>
          <option value="20">20 / page</option>
          <option value="50">50 / page</option>
        </select>
      </div>
    </div>
  );
}

// Rental Modal
export function RentalModal({ kind, rental, onClose, onConfirm }) {
  const [date, setDate] = useState("2026-12-09");
  const [condition, setCondition] = useState("Good Condition");
  const [notes, setNotes] = useState("");

  if (!kind) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-2xl">
        <h3 className="font-serif text-xl font-bold text-[var(--heading)]">
          {kind === "return"
            ? "Process Rental Return"
            : kind === "extend"
              ? "Extend Rental"
              : "Cancel Reservation?"}
        </h3>

        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          {rental?.dress} · {rental?.customer}
        </p>

        {kind !== "cancel" && (
          <div className="mt-4 space-y-3">
            <label className="block text-xs text-[var(--heading)]">
              {kind === "return" ? "Actual Return Date" : "New Return Date"}

              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className={input + " mt-1"}
              />
            </label>

            {kind === "return" && (
              <label className="block text-xs text-[var(--heading)]">
                Dress Condition
                <select
                  value={condition}
                  onChange={(e) => setCondition(e.target.value)}
                  className={input + " mt-1"}
                >
                  <option>Good Condition</option>
                  <option>Needs Cleaning</option>
                  <option>Damaged</option>
                  <option>Needs Repair</option>
                </select>
              </label>
            )}

            <label className="block text-xs text-[var(--heading)]">
              Notes
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className={input + " mt-1"}
                rows="3"
              />
            </label>
          </div>
        )}

        <div className="mt-5 flex justify-end gap-2">
          <button onClick={onClose} className={light}>
            Cancel
          </button>

          <button
            onClick={() => onConfirm({ date, condition, notes })}
            className={gold}
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
