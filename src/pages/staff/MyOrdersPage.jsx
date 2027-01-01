import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Search,
  Eye,
  PackageCheck,
  Clock3,
  CheckCircle2,
  Ban,
  SlidersHorizontal,
  RotateCcw,
  CalendarDays,
  FileBarChart2,
  ClipboardList,
  AlertCircle,
} from "lucide-react";

import StaffPageHeader from "../../components/staff-panel/common/StaffPageHeader";
import OrderStatusBadge from "../../components/staff-panel/orders/OrderStatusBadge";
import OrderDetailsDrawer from "../../components/staff-panel/orders/OrderDetailsDrawer";

import {
  getMyOrders,
  updateMyOrderStatus,
  updateMyOrderNotes,
  getCurrentStaffIdentity,
} from "../../services/staffOrderService";

const money = (n) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(Number(n || 0));

const date = (o) => o.orderDate || o.createdAt?.slice(0, 10) || "";

const customer = (o) =>
  o.customerName || o.customer?.name || "Unknown customer";

const dress = (o) =>
  (o.items || [])
    .map((i) => i.dressName || i.name)
    .filter(Boolean)
    .join(", ") || "—";

const id = (o) => o.orderNumber || o.id;

const initialChecklist = (o) => o.staffPreparation || {};

export default function MyOrdersPage() {
  const [rows, setRows] = useState([]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [payment, setPayment] = useState("All");
  const [sort, setSort] = useState("newest");
  const [selected, setSelected] = useState(null);
  const [checklist, setChecklist] = useState({});
  const [notes, setNotes] = useState("");
  const [notice, setNotice] = useState("");

  const staff = getCurrentStaffIdentity();

  const refresh = useCallback(() => {
    const updatedOrders = getMyOrders();

    setRows(updatedOrders);

    setSelected((current) =>
      current ? updatedOrders.find((o) => o.id === current.id) || null : null,
    );
  }, []);

  useEffect(() => {
    refresh();

    const onUpdate = () => refresh();

    window.addEventListener("smartstock-orders-updated", onUpdate);
    window.addEventListener("storage", onUpdate);

    return () => {
      window.removeEventListener("smartstock-orders-updated", onUpdate);
      window.removeEventListener("storage", onUpdate);
    };
  }, [refresh]);

  const openDetails = (o) => {
    setSelected(o);
    setChecklist(initialChecklist(o));
    setNotes(o.staffInternalNotes || "");
    setNotice("");
  };

  const filtered = useMemo(() => {
    let list = rows.filter((o) => {
      const text = [id(o), customer(o), dress(o), o.customerPhone]
        .join(" ")
        .toLowerCase();

      return (
        text.includes(query.toLowerCase()) &&
        (status === "All" || o.orderStatus === status) &&
        (payment === "All" || o.paymentStatus === payment)
      );
    });

    return list.sort((a, b) => {
      if (sort === "oldest") {
        return new Date(date(a)) - new Date(date(b));
      }

      if (sort === "amount-high") {
        return Number(b.total || 0) - Number(a.total || 0);
      }

      if (sort === "amount-low") {
        return Number(a.total || 0) - Number(b.total || 0);
      }

      if (sort === "customer") {
        return customer(a).localeCompare(customer(b));
      }

      return new Date(date(b)) - new Date(date(a));
    });
  }, [rows, query, status, payment, sort]);

  const stats = {
    total: rows.length,

    pending: rows.filter((o) => o.orderStatus === "Pending").length,

    completed: rows.filter((o) =>
      ["Delivered", "Completed"].includes(o.orderStatus),
    ).length,

    cancelled: rows.filter((o) => o.orderStatus === "Cancelled").length,
  };

  const statuses = [
    "Pending",
    "Confirmed",
    "Processing",
    "Preparing",
    "Ready",
    "Shipped",
    "Delivered",
    "Completed",
    "Cancelled",
  ];

  const setOrderStatus = (next) => {
    if (!selected) return;

    const result = updateMyOrderStatus(
      selected.id,
      next,
      "Updated by assigned staff member.",
      checklist,
    );

    if (!result.ok) {
      setNotice(result.reason);
      return;
    }

    setNotice(`Order status updated to ${next}.`);

    refresh();

    setSelected(getMyOrders().find((o) => o.id === selected.id) || null);
  };

  const saveNotes = () => {
    if (!selected) return;

    const ok = updateMyOrderNotes(selected.id, notes);

    setNotice(ok ? "Internal notes saved." : "Could not save notes.");

    refresh();
  };

  const topDresses = useMemo(() => {
    const map = {};

    rows.forEach((o) =>
      (o.items || []).forEach((i) => {
        const name = i.dressName || i.name || "Dress";

        map[name] = (map[name] || 0) + Number(i.quantity || 1);
      }),
    );

    return Object.entries(map)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4);
  }, [rows]);

  const counts = statuses
    .map((s) => ({
      name: s,
      count: rows.filter((o) => o.orderStatus === s).length,
    }))
    .filter((x) => x.count > 0);

  const max = Math.max(1, ...topDresses.map((x) => x[1]));

  return (
    <div className="space-y-5">
      {/* PAGE HEADER */}
      <StaffPageHeader
        title={
          <span className="inline-flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e9ede5] text-[#5f6f5c]">
              <ClipboardList size={22} />
            </span>

            <span>My Orders</span>
          </span>
        }
        subtitle={`Orders assigned to ${staff.name || "your staff account"}. Manage preparation and customer handover.`}
      />

      {/* STATISTICS */}
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <Stat
          icon={<PackageCheck />}
          label="My Orders"
          value={stats.total}
          hint="Assigned to you"
        />

        <Stat
          icon={<Clock3 />}
          label="Pending Orders"
          value={stats.pending}
          hint="Awaiting action"
        />

        <Stat
          icon={<CheckCircle2 />}
          label="Completed Orders"
          value={stats.completed}
          hint="Successfully delivered"
        />

        <Stat
          icon={<Ban />}
          label="Cancelled Orders"
          value={stats.cancelled}
          hint="Cancelled orders"
        />
      </div>

      {/* QUICK ACTIONS - MOVED ABOVE FILTERS */}
      <section className="card p-4">
        <h2 className="mb-3 font-bold">Quick Actions</h2>

        <div className="grid gap-3 sm:grid-cols-3">
          <Quick
            icon={<CalendarDays size={19} />}
            title="Orders Calendar"
            desc="Review delivery dates"
            onClick={() => window.location.assign("/staff/orders/calendar")}
          />

          <Quick
            icon={<ClipboardList size={19} />}
            title="Manage Orders"
            desc="Return to assigned orders"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
          />

          <Quick
            icon={<FileBarChart2 size={19} />}
            title="Order Reports"
            desc="View your order summary"
            onClick={() => window.location.assign("/staff/orders/reports")}
          />
        </div>
      </section>

      {/* SEARCH & FILTERS */}
      <section className="card space-y-4 p-4 sm:p-5">
        <div className="flex items-center gap-2 font-bold">
          <SlidersHorizontal size={18} />
          Search & Filters
        </div>

        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <div className="relative">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
            />

            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Order, customer, dress, phone..."
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] py-3 pl-10 pr-3 text-sm outline-none focus:ring-2 focus:ring-[var(--primary)]"
            />
          </div>

          <Select
            value={status}
            onChange={setStatus}
            options={["All", ...statuses]}
            label="All statuses"
          />

          <Select
            value={payment}
            onChange={setPayment}
            options={["All", "Paid", "Pending", "Partial", "Refunded"]}
            label="All payment statuses"
          />

          <Select
            value={sort}
            onChange={setSort}
            options={[
              "newest",
              "oldest",
              "amount-high",
              "amount-low",
              "customer",
            ]}
            labels={[
              "Newest first",
              "Oldest first",
              "Highest amount",
              "Lowest amount",
              "Customer name",
            ]}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-[var(--text-secondary)]">
            Showing {filtered.length} of {rows.length} assigned orders
          </p>

          <button
            onClick={() => {
              setQuery("");
              setStatus("All");
              setPayment("All");
              setSort("newest");
            }}
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-3 py-2 text-xs font-semibold"
          >
            <RotateCcw size={14} />
            Reset filters
          </button>
        </div>
      </section>

      {/* ASSIGNED ORDERS TABLE */}
      <section className="card overflow-hidden">
        <div className="flex items-center justify-between border-b border-[var(--border)] p-4">
          <div>
            <h2 className="font-bold">Assigned Orders</h2>

            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Only orders assigned to your staff profile are displayed.
            </p>
          </div>

          <span className="rounded-lg bg-[var(--background)] px-3 py-1.5 text-xs">
            {filtered.length} orders
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="bg-[var(--background)] text-xs text-[var(--text-secondary)]">
              <tr>
                {[
                  "Order ID",
                  "Customer",
                  "Dress",
                  "Date",
                  "Status",
                  "Payment",
                  "Total",
                  "Action",
                ].map((x) => (
                  <th
                    key={x}
                    className="whitespace-nowrap px-4 py-3 font-semibold"
                  >
                    {x}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {filtered.map((o) => (
                <tr
                  key={o.id}
                  className="border-t border-[var(--border)] hover:bg-[var(--background)]/70"
                >
                  <td className="px-4 py-4 font-bold text-[var(--primary)]">
                    {id(o)}
                  </td>

                  <td className="px-4 py-4">
                    <p className="font-semibold">{customer(o)}</p>

                    <p className="text-xs text-[var(--text-secondary)]">
                      {o.customerPhone || "—"}
                    </p>
                  </td>

                  <td className="max-w-[190px] px-4 py-4">
                    <p className="truncate">{dress(o)}</p>

                    <p className="text-xs text-[var(--text-secondary)]">
                      {(o.items || []).reduce(
                        (n, i) => n + Number(i.quantity || 1),
                        0,
                      )}{" "}
                      item(s)
                    </p>
                  </td>

                  <td className="whitespace-nowrap px-4 py-4 text-xs text-[var(--text-secondary)]">
                    {date(o) || "—"}
                  </td>

                  <td className="px-4 py-4">
                    <OrderStatusBadge status={o.orderStatus} />
                  </td>

                  <td className="px-4 py-4">
                    <span className="text-xs">{o.paymentStatus || "—"}</span>

                    <p className="text-[11px] text-[var(--text-secondary)]">
                      {o.paymentMethod || ""}
                    </p>
                  </td>

                  <td className="whitespace-nowrap px-4 py-4 font-semibold">
                    {money(o.total)}
                  </td>

                  <td className="px-4 py-4">
                    <button
                      onClick={() => openDetails(o)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-3 py-2 text-xs font-semibold hover:border-[var(--primary)]"
                    >
                      <Eye size={14} />
                      Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filtered.length === 0 && (
            <div className="px-5 py-14 text-center">
              <AlertCircle className="mx-auto mb-3 text-[var(--text-secondary)]" />

              <p className="font-semibold">No assigned orders found</p>

              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Orders appear here after an administrator assigns them to your
                staff profile.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* COMPACT ORDER OVERVIEW CARDS */}
      <div className="grid items-start gap-4 xl:grid-cols-2">
        {/* ORDER STATUS OVERVIEW */}
        <section className="card p-4">
          <h2 className="mb-3 text-sm font-bold">Order Status Overview</h2>

          {counts.length ? (
            <div className="space-y-2">
              {counts.map((x) => (
                <button
                  key={x.name}
                  onClick={() => setStatus(x.name)}
                  className="flex w-full items-center gap-3 text-left"
                >
                  <span className="w-24 shrink-0 text-xs">{x.name}</span>

                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--background)]">
                    <span
                      className="block h-full rounded-full bg-[var(--primary)]"
                      style={{
                        width: `${(x.count / Math.max(1, rows.length)) * 100}%`,
                      }}
                    />
                  </span>

                  <b className="w-6 text-right text-xs">{x.count}</b>
                </button>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[var(--text-secondary)]">
              No status data available yet.
            </p>
          )}
        </section>

        {/* TOP ORDERED DRESSES */}
        <section className="card p-4">
          <h2 className="mb-3 text-sm font-bold">Top Ordered Dresses</h2>

          {topDresses.length ? (
            topDresses.map(([name, count]) => (
              <div key={name} className="mb-3 last:mb-0">
                <div className="mb-1 flex justify-between gap-3 text-xs">
                  <span className="truncate">{name}</span>
                  <b>{count}</b>
                </div>

                <div className="h-1.5 overflow-hidden rounded-full bg-[var(--background)]">
                  <div
                    className="h-full rounded-full bg-[var(--champagne)]"
                    style={{
                      width: `${(count / max) * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))
          ) : (
            <p className="text-xs text-[var(--text-secondary)]">
              Dress statistics will appear when assigned orders contain items.
            </p>
          )}
        </section>
      </div>

      {/* ORDER DETAILS DRAWER */}
      {selected && (
        <OrderDetailsDrawer
          order={selected}
          onClose={() => setSelected(null)}
          checklist={checklist}
          onChecklistChange={setChecklist}
          notes={notes}
          setNotes={setNotes}
          onSaveNotes={saveNotes}
          onStatusChange={setOrderStatus}
        />
      )}

      {/* NOTIFICATION */}
      {notice && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-[90] max-w-sm rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-sm shadow-xl"
        >
          {notice}

          <button className="ml-3 font-bold" onClick={() => setNotice("")}>
            ×
          </button>
        </div>
      )}
    </div>
  );
}

/* STAT CARD */
function Stat({ icon, label, value, hint }) {
  return (
    <div className="card flex min-h-[112px] items-center justify-start gap-3 p-4 transition-all duration-200 hover:-translate-y-1 hover:shadow-md sm:p-5">
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#e9ede5] text-[#5f6f5c]">
        {icon}
      </div>

      <div className="min-w-0 flex-1 text-left">
        <p className="text-xs font-medium text-[var(--text-secondary)]">
          {label}
        </p>

        <p className="mt-1 text-2xl font-bold text-[var(--heading)]">{value}</p>

        <p className="mt-1 text-xs text-[var(--text-secondary)]">{hint}</p>
      </div>
    </div>
  );
}

/* SELECT */
function Select({ value, onChange, options, label, labels }) {
  return (
    <select
      aria-label={label || "Sort orders"}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-[var(--primary)]"
    >
      {options.map((x, i) => (
        <option key={x} value={x}>
          {labels?.[i] || (x === "All" ? label || "All" : x)}
        </option>
      ))}
    </select>
  );
}

/* QUICK ACTION */
function Quick({ icon, title, desc, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-3 rounded-xl border border-[var(--border)] p-4 text-left transition hover:border-[var(--primary)] hover:bg-[var(--background)]"
    >
      <span className="text-[var(--primary)]">{icon}</span>

      <span>
        <b className="block text-sm">{title}</b>

        <small className="text-xs text-[var(--text-secondary)]">{desc}</small>
      </span>
    </button>
  );
}
