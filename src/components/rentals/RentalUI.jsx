import { useEffect, useState } from "react";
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

import useDresses from "../../hooks/useDresses";

// =====================================================
// SHARED THEME STYLES
// =====================================================

export const panel =
  "rounded-2xl border border-[var(--border)] !bg-[var(--surface)] !backdrop-blur-none shadow-[var(--shadow)] transition-all duration-300";

export const input =
  "w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--heading)] outline-none transition-all duration-300 focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/20";

export const gold =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-3 text-sm font-semibold text-[var(--surface)] transition-all duration-300 hover:bg-[var(--primary-hover)]";

export const light =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm font-semibold text-[var(--heading)] transition-all duration-300 hover:bg-[var(--light-beige)]";

export const statusColor = (status) =>
  ({
    Active: "bg-[var(--light-beige)] text-[var(--primary)]",
    Completed: "bg-[var(--light-beige)] text-[var(--primary)]",
    Returned: "bg-[var(--soft-gold)] text-[var(--heading)]",
    Pending: "bg-[var(--light-beige)] text-[var(--heading)]",
    Confirmed: "bg-[var(--light-beige)] text-[var(--primary)]",
    Overdue: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300",
    Cancelled: "bg-[var(--background)] text-[var(--text-secondary)]",
  })[status] || "bg-[var(--light-beige)] text-[var(--heading)]";

// =====================================================
// RENTAL HEADER
// =====================================================

export function RentalHeader() {
  return (
    <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex items-start gap-3">
        <div className="rounded-2xl bg-[var(--light-beige)] p-3 text-[var(--primary)]">
          <CalendarDays size={30} />
        </div>

        <div>
          <h1 className="font-serif text-3xl font-bold text-[var(--heading)] md:text-4xl">
            Reservations & Rentals
          </h1>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Manage dress reservations and rentals with ease.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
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

// =====================================================
// RENTAL SUMMARY
// =====================================================

export function RentalSummary({ metrics = {} }) {
  const data = [
    ["Total Reservations", metrics.totalReservations ?? 0, CalendarDays],
    ["Active Rentals", metrics.activeRentals ?? 0, Shirt],
    ["Upcoming Returns", metrics.upcomingReturns ?? 0, Clock3],
    [
      "Total Rental Revenue",
      `$${(metrics.totalRevenue ?? 0).toLocaleString()}`,
      DollarSign,
    ],
  ];

  const colors = [
    "bg-[var(--light-beige)] text-[var(--primary)]",
    "bg-[var(--soft-gold)] text-[var(--primary)]",
    "bg-[var(--light-beige)] text-[var(--primary)]",
    "bg-[var(--soft-gold)] text-[var(--primary)]",
  ];

  return (
    <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {data.map(([label, value, Icon], index) => (
        <div key={label} className={`${panel} flex items-center gap-4 p-4`}>
          <div
            className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full ${colors[index]}`}
          >
            <Icon size={30} />
          </div>

          <div>
            <p className="text-sm text-[var(--text-secondary)]">{label}</p>

            <p className="font-serif text-2xl font-bold text-[var(--heading)]">
              {value}
            </p>

            <p className="text-xs font-semibold text-[var(--primary)]">
              Updated from reservations
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

// =====================================================
// RENTAL CHARTS
// =====================================================

export function RentalCharts({ onStatus, rows = [] }) {
  const [range, setRange] = useState("30 Days");

  const chartData = (() => {
    const now = new Date();

    const validRows = rows.filter(
      (r) => !["Cancelled", "Canceled"].includes(r.status),
    );

    let count = 7;
    let unit = "day";

    if (range === "30 Days") {
      count = 30;
      unit = "day";
    }

    if (range === "3 Months") {
      count = 12;
      unit = "week";
    }

    if (range === "1 Year") {
      count = 12;
      unit = "month";
    }

    const bucketMap = new Map();

    for (let i = count - 1; i >= 0; i--) {
      const date = new Date(now);

      if (unit === "day") date.setDate(date.getDate() - i);

      if (unit === "week") date.setDate(date.getDate() - i * 7);

      if (unit === "month") date.setMonth(date.getMonth() - i);

      let label;

      if (unit === "day") {
        label = date.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        });
      } else if (unit === "week") {
        label = `W${count - i}`;
      } else {
        label = date.toLocaleDateString("en-US", {
          month: "short",
        });
      }

      let key;

      if (unit === "day") {
        key = date.toISOString().slice(0, 10);
      } else if (unit === "week") {
        key = `${date.getFullYear()}-${Math.ceil(date.getDate() / 7)}-${date.getMonth()}`;
      } else {
        key = `${date.getFullYear()}-${date.getMonth()}`;
      }

      bucketMap.set(key, { label, value: 0 });
    }

    validRows.forEach((r) => {
      const raw = r.createdAt || r.reservationDate || r.startDate || r.date;

      if (!raw) return;

      const date = new Date(raw);

      if (Number.isNaN(date.getTime())) return;

      let key;

      if (unit === "day") {
        key = date.toISOString().slice(0, 10);
      } else if (unit === "week") {
        key = `${date.getFullYear()}-${Math.ceil(date.getDate() / 7)}-${date.getMonth()}`;
      } else {
        key = `${date.getFullYear()}-${date.getMonth()}`;
      }

      if (bucketMap.has(key)) {
        bucketMap.get(key).value += 1;
      }
    });

    return [...bucketMap.values()];
  })();

  const statusNames = [
    "Active",
    "Pending",
    "Confirmed",
    "Completed",
    "Overdue",
  ];

  const statusColors = [
    "var(--primary)",
    "var(--champagne)",
    "#8b9c83",
    "var(--soft-gold)",
    "#c66b63",
  ];

  const statusCounts = statusNames.map((name, index) => ({
    name,
    value: rows.filter(
      (r) =>
        r.status === name || (name === "Completed" && r.status === "Returned"),
    ).length,
    color: statusColors[index],
  }));

  const totalStatus = statusCounts.reduce((sum, item) => sum + item.value, 0);

  const pie = statusCounts.map((item) => ({
    ...item,
    percent: totalStatus ? Math.round((item.value * 100) / totalStatus) : 0,
  }));

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.5fr_1fr]">
      {/* RENTAL TRENDS */}

      <section className={`${panel} p-4`}>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 font-serif text-lg font-bold text-[var(--heading)]">
            <BarChart3 className="text-[var(--primary)]" />
            Rental Trends
          </h2>

          <div className="flex flex-wrap gap-1">
            {["7 Days", "30 Days", "3 Months", "1 Year"].map((item) => (
              <button
                key={item}
                onClick={() => setRange(item)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs transition-all duration-300 ${
                  range === item
                    ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--surface)]"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--heading)] hover:bg-[var(--light-beige)]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="h-[230px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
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
                allowDecimals={false}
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
                name="Reservations"
                fill="var(--primary)"
                radius={[7, 7, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* RENTAL STATUS */}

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
                  onClick={(item) => onStatus?.(item.name)}
                >
                  {pie.map((item) => (
                    <Cell key={item.name} fill={item.color} />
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
            {pie.map((item) => (
              <button
                key={item.name}
                onClick={() => onStatus?.(item.name)}
                className="flex w-full justify-between text-xs text-[var(--heading)]"
              >
                <span>{item.name}</span>
                <b>{item.percent}%</b>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// =====================================================
// QUICK ACTIONS
// =====================================================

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

// =====================================================
// RENTAL FILTERS
// =====================================================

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
          ].map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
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
          ].map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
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

// =====================================================
// RENTAL TABLE
// =====================================================

export function RentalTable({
  rows = [],
  selected = [],
  setSelected,
  onDelete,
}) {
  const all =
    rows.length > 0 && rows.every((item) => selected.includes(item.id));

  const { dresses = [] } = useDresses();

  const getDress = (rental) => {
    return dresses.find(
      (dress) =>
        dress.name?.trim().toLowerCase() === rental.dress?.trim().toLowerCase(),
    );
  };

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
                  setSelected(
                    e.target.checked ? rows.map((item) => item.id) : [],
                  )
                }
              />
            </th>

            {[
              "Customer",
              "Dress SKU",
              "Dress Name",
              "Reservation Date",
              "Rental Period",
              "Return Date",
              "Status",
              "Total Fee",
              "Actions",
            ].map((item) => (
              <th key={item} className="p-3">
                {item}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((r) => {
            const dress = getDress(r);

            return (
              <tr
                key={r.id}
                className="border-t border-[var(--border)] transition-colors hover:bg-[var(--light-beige)]"
              >
                {/* Checkbox */}

                <td className="p-3">
                  <input
                    type="checkbox"
                    checked={selected.includes(r.id)}
                    onChange={() =>
                      setSelected((current) =>
                        current.includes(r.id)
                          ? current.filter((id) => id !== r.id)
                          : [...current, r.id],
                      )
                    }
                  />
                </td>

                {/* Customer */}

                <td className="p-3">
                  <div className="flex items-center gap-2">
                    <img
                      src={r.avatar || "https://placehold.co/40x40?text=C"}
                      className="h-8 w-8 rounded-full object-cover"
                      alt=""
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://placehold.co/40x40?text=C";
                      }}
                    />

                    <span className="whitespace-nowrap">{r.customer}</span>
                  </div>
                </td>

                {/* Dress SKU */}

                <td className="p-3">
                  {dress ? (
                    <Link
                      to={`/admin/dresses/${dress.id}`}
                      title="View complete dress details"
                      className="inline-flex items-center rounded-lg bg-[var(--light-beige)] px-3 py-2 font-semibold text-[var(--primary)] transition-all duration-300 hover:bg-[var(--primary)] hover:text-white"
                    >
                      {dress.sku || "No SKU"}
                    </Link>
                  ) : (
                    <span className="text-xs text-[var(--text-secondary)]">
                      No SKU
                    </span>
                  )}
                </td>

                {/* Dress Name */}

                <td className="p-3">
                  <span className="font-medium">{r.dress}</span>
                </td>

                {/* Reservation Date */}

                <td className="whitespace-nowrap p-3">{r.reservationDate}</td>

                {/* Rental Period */}

                <td className="whitespace-nowrap p-3">{r.duration} days</td>

                {/* Return Date */}

                <td className="whitespace-nowrap p-3">{r.returnDate}</td>

                {/* Status */}

                <td className="p-3">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${statusColor(r.status)}`}
                  >
                    {r.status}
                  </span>
                </td>

                {/* Total Fee */}

                <td className="whitespace-nowrap p-3 font-semibold">
                  ${Number(r.fee || 0).toFixed(2)}
                </td>

                {/* Actions */}

                <td className="p-3">
                  <div className="flex gap-1">
                    <Link
                      title="View Reservation"
                      to={`/admin/rentals/${r.id}`}
                      className="rounded-lg bg-[var(--light-beige)] p-2 text-[var(--primary)] transition-colors hover:bg-[var(--soft-gold)]"
                    >
                      <Eye size={16} />
                    </Link>

                    <Link
                      title="Edit Reservation"
                      to={`/admin/rentals/${r.id}/edit`}
                      className="rounded-lg bg-[var(--light-beige)] p-2 text-[var(--primary)] transition-colors hover:bg-[var(--soft-gold)]"
                    >
                      <Pencil size={16} />
                    </Link>

                    <button
                      title="Cancel Reservation"
                      onClick={() => onDelete?.(r)}
                      className="rounded-lg bg-red-100 p-2 text-red-600 transition-colors hover:bg-red-200 dark:bg-red-900/30 dark:text-red-300 dark:hover:bg-red-900/50"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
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

// =====================================================
// RENTAL PAGINATION
// =====================================================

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
          className={`${light} disabled:cursor-not-allowed disabled:opacity-40`}
        >
          Previous
        </button>

        {Array.from({ length: pages }, (_, i) => i + 1)
          .slice(0, 5)
          .map((number) => (
            <button
              key={number}
              onClick={() => setPage(number)}
              className={`h-10 min-w-10 rounded-lg border transition-all duration-300 ${
                page === number
                  ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--surface)]"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--heading)] hover:bg-[var(--light-beige)]"
              }`}
            >
              {number}
            </button>
          ))}

        <button
          disabled={page === pages}
          onClick={() => setPage(page + 1)}
          className={`${light} disabled:cursor-not-allowed disabled:opacity-40`}
        >
          Next ›
        </button>

        <select
          value={size}
          onChange={(e) => {
            setSize(Number(e.target.value));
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

// =====================================================
// RENTAL MODAL
// =====================================================

export function RentalModal({
  kind,
  rental,
  rentals = [],
  onClose,
  onConfirm,
}) {
  const today = new Date().toISOString().slice(0, 10);

  const [selectedRentalId, setSelectedRentalId] = useState(
    String(rental?.id || ""),
  );

  const [date, setDate] = useState(rental?.returnDate || today);
  const [condition, setCondition] = useState("Good Condition");
  const [notes, setNotes] = useState("");

  // Reset modal states whenever a different modal/rental is opened
  useEffect(() => {
    setSelectedRentalId(String(rental?.id || ""));
    setDate(rental?.returnDate || today);
    setCondition("Good Condition");
    setNotes("");
  }, [kind, rental?.id]);

  if (!kind) return null;

  const selectedRental =
    rentals.find((item) => String(item.id) === selectedRentalId) || rental;

  const handleRentalChange = (e) => {
    const id = e.target.value;

    setSelectedRentalId(id);

    const selected = rentals.find((item) => String(item.id) === id);

    if (selected) {
      setDate(selected.returnDate || today);
    }
  };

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

        {/* RENTAL DROPDOWN */}

        {(kind === "return" || kind === "extend") && (
          <div className="mt-4">
            <label className="block text-xs font-semibold text-[var(--heading)]">
              Select Rental
              <select
                value={selectedRentalId}
                onChange={handleRentalChange}
                className={input + " mt-1"}
              >
                {rentals.length === 0 && (
                  <option value="">No rentals available</option>
                )}

                {rentals.map((item) => (
                  <option key={item.id} value={String(item.id)}>
                    {item.customer} — {item.dress} — {item.returnDate}
                  </option>
                ))}
              </select>
            </label>
          </div>
        )}

        <p className="mt-3 text-sm text-[var(--text-secondary)]">
          {selectedRental?.dress} · {selectedRental?.customer}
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
                rows={3}
              />
            </label>
          </div>
        )}

        <div className="mt-5 flex justify-end gap-2">
          <button onClick={onClose} className={light}>
            Cancel
          </button>

          <button
            disabled={
              (kind === "return" || kind === "extend") &&
              (!selectedRentalId || rentals.length === 0)
            }
            onClick={() =>
              onConfirm?.({
                rentalId: selectedRental?.id,
                date,
                condition,
                notes,
              })
            }
            className={
              gold + " disabled:cursor-not-allowed disabled:opacity-40"
            }
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
