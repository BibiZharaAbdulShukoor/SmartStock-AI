import { useEffect, useMemo, useState } from "react";
import { rentals as sampleRentals } from "../../data/rentals";

import {
  RentalHeader,
  RentalSummary,
  RentalCharts,
  QuickActions,
  RentalFilters,
  RentalTable,
  RentalPagination,
  RentalModal,
  panel,
  light,
} from "../../components/rentals/RentalUI";

export default function RentalsPage() {
  const [rows, setRows] = useState(() => {
    try {
      const savedRentals = localStorage.getItem("smartstock_rentals");

      return savedRentals ? JSON.parse(savedRentals) : sampleRentals;
    } catch (error) {
      console.error("Error loading rentals:", error);
      return sampleRentals;
    }
  });

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All Status");
  const [sort, setSort] = useState("Newest First");
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(5);
  const [selected, setSelected] = useState([]);
  const [modal, setModal] = useState(null);

  // Save rentals whenever rows change
  useEffect(() => {
    localStorage.setItem("smartstock_rentals", JSON.stringify(rows));
  }, [rows]);

  // Filter and sort rentals
  const filtered = useMemo(() => {
    let a = rows.filter(
      (r) =>
        (status === "All Status" || r.status === status) &&
        `${r.id} ${r.customer} ${r.dress} ${r.phone || ""}`
          .toLowerCase()
          .includes(search.toLowerCase()),
    );

    if (sort === "Oldest First") {
      a = [...a].reverse();
    }

    if (sort === "Return Date") {
      a.sort((x, y) => x.returnDate.localeCompare(y.returnDate));
    }

    if (sort === "Highest Fee") {
      a.sort((x, y) => y.fee - x.fee);
    }

    if (sort === "Lowest Fee") {
      a.sort((x, y) => x.fee - y.fee);
    }

    if (sort === "Customer A–Z") {
      a.sort((x, y) => x.customer.localeCompare(y.customer));
    }

    return a;
  }, [rows, search, status, sort]);

  // Export rentals as CSV
  const exportCSV = (list) => {
    const head = [
      "Rental ID",
      "Customer",
      "Dress",
      "Reservation Date",
      "Pickup Date",
      "Return Date",
      "Fee",
      "Deposit",
      "Payment",
      "Status",
    ];

    const lines = [
      head,
      ...list.map((r) => [
        r.id,
        r.customer,
        r.dress,
        r.reservationDate,
        r.pickupDate,
        r.returnDate,
        r.fee,
        r.deposit,
        r.payment,
        r.status,
      ]),
    ]
      .map((row) =>
        row.map((v) => `"${String(v ?? "").replaceAll('"', '""')}"`).join(","),
      )
      .join("\n");

    const url = URL.createObjectURL(
      new Blob([lines], { type: "text/csv;charset=utf-8;" }),
    );

    const a = document.createElement("a");
    a.href = url;
    a.download = "smartstock-rentals.csv";
    a.click();

    URL.revokeObjectURL(url);
  };

  // Return, extend or delete rental
  const confirm = (values = {}) => {
    if (!modal?.rental) return;

    // Delete reservation
    if (modal.kind === "cancel") {
      setRows((old) => old.filter((r) => r.id !== modal.rental.id));

      setSelected((old) => old.filter((id) => id !== modal.rental.id));

      setModal(null);
      return;
    }

    const { date, condition, notes } = values;

    // Return or extend reservation
    setRows((old) =>
      old.map((r) =>
        r.id === modal.rental.id
          ? modal.kind === "return"
            ? {
                ...r,
                status: "Returned",
                returnDate: date,
                notes:
                  `${r.notes || ""} ${condition || ""}. ${notes || ""}`.trim(),
              }
            : {
                ...r,
                returnDate: date,
                notes: `${r.notes || ""} Extension: ${notes || ""}`.trim(),
              }
          : r,
      ),
    );

    setModal(null);
  };

  const chosen = rows.find((r) => r.status === "Active") || rows[0];

  return (
    <div className="space-y-4">
      <RentalHeader />

      <RentalSummary />

      <RentalCharts
        onStatus={(s) => {
          setStatus(s);
          setPage(1);
        }}
      />

      <QuickActions
        onReturn={() => {
          if (chosen) setModal({ kind: "return", rental: chosen });
        }}
        onExtend={() => {
          if (chosen) setModal({ kind: "extend", rental: chosen });
        }}
        onExport={() => exportCSV(filtered)}
      />

      <section
        className={`${panel} !bg-[var(--surface)] !backdrop-blur-none overflow-hidden`}
      >
        <div className="space-y-3 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-serif text-xl font-bold text-[var(--heading)]">
              Reservations &amp; Rentals List
            </h2>

            <button
              onClick={() =>
                exportCSV(
                  selected.length
                    ? rows.filter((r) => selected.includes(r.id))
                    : filtered,
                )
              }
              className={light}
            >
              Export CSV
            </button>
          </div>

          <RentalFilters
            search={search}
            setSearch={(v) => {
              setSearch(v);
              setPage(1);
            }}
            status={status}
            setStatus={(v) => {
              setStatus(v);
              setPage(1);
            }}
            sort={sort}
            setSort={setSort}
          />

          {selected.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--light-beige)] p-3 text-sm text-[var(--heading)]">
              <b>{selected.length} selected</b>

              <button
                onClick={() => {
                  setRows((old) =>
                    old.map((r) =>
                      selected.includes(r.id) && r.status === "Pending"
                        ? { ...r, status: "Confirmed" }
                        : r,
                    ),
                  );

                  setSelected([]);
                }}
                className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--heading)] transition hover:bg-[var(--light-beige)]"
              >
                Confirm selected pending
              </button>

              <button
                onClick={() =>
                  exportCSV(rows.filter((r) => selected.includes(r.id)))
                }
                className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--heading)] transition hover:bg-[var(--light-beige)]"
              >
                Export selected
              </button>
            </div>
          )}
        </div>

        <RentalTable
          rows={filtered.slice((page - 1) * size, page * size)}
          selected={selected}
          setSelected={setSelected}
          onDelete={(r) => setModal({ kind: "cancel", rental: r })}
        />

        <RentalPagination
          page={page}
          setPage={setPage}
          size={size}
          setSize={setSize}
          total={filtered.length}
        />
      </section>

      <RentalModal
        kind={modal?.kind}
        rental={modal?.rental}
        onClose={() => setModal(null)}
        onConfirm={confirm}
      />
    </div>
  );
}
