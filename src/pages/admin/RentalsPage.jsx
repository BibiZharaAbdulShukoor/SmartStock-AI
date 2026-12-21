import { useEffect, useMemo, useRef, useState } from "react";

import { rentals as sampleRentals } from "../../data/rentals";
import useNotifications from "../../hooks/useNotifications";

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

const RENTALS_KEY = "smartstock_rentals";
const RENTAL_REMINDERS_KEY = "smartstock_rental_reminders";

// Load reminder history from LocalStorage
const getSavedReminders = () => {
  try {
    const saved = JSON.parse(
      localStorage.getItem(RENTAL_REMINDERS_KEY) || "[]",
    );

    return new Set(Array.isArray(saved) ? saved : []);
  } catch (error) {
    console.error("Error loading rental reminders:", error);
    return new Set();
  }
};

export default function RentalsPage() {
  const { addNotification } = useNotifications();

  const sentReminders = useRef(getSavedReminders());

  // =====================================================
  // RENTALS DATA
  // =====================================================

  const [rows, setRows] = useState(() => {
    try {
      const saved = localStorage.getItem(RENTALS_KEY);

      if (saved === null) return sampleRentals;

      const parsed = JSON.parse(saved);

      return Array.isArray(parsed) ? parsed : sampleRentals;
    } catch (error) {
      console.error("Error loading rentals:", error);
      return sampleRentals;
    }
  });

  // Keep page data synchronized when ReservationForm adds/edits a reservation.
  useEffect(() => {
    const syncRentals = () => {
      try {
        const saved = localStorage.getItem(RENTALS_KEY);
        if (saved !== null) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) setRows(parsed);
        }
      } catch (error) {
        console.error("Error syncing rentals:", error);
      }
    };
    window.addEventListener("smartstock:data-updated", syncRentals);
    window.addEventListener("storage", syncRentals);
    return () => {
      window.removeEventListener("smartstock:data-updated", syncRentals);
      window.removeEventListener("storage", syncRentals);
    };
  }, []);

  const metrics = useMemo(() => {
    const activeStatuses = ["Active", "Confirmed"];
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const inNext30Days = new Date(today);
    inNext30Days.setDate(inNext30Days.getDate() + 30);
    const validRows = rows.filter(
      (r) => !["Cancelled", "Canceled"].includes(r.status),
    );
    const upcomingReturns = validRows.filter((r) => {
      if (!r.returnDate || ["Returned", "Completed"].includes(r.status))
        return false;
      const date = new Date(`${r.returnDate}T00:00:00`);
      return (
        !Number.isNaN(date.getTime()) && date >= today && date <= inNext30Days
      );
    }).length;
    return {
      totalReservations: rows.length,
      activeRentals: rows.filter((r) => activeStatuses.includes(r.status))
        .length,
      upcomingReturns,
      totalRevenue: validRows.reduce((sum, r) => sum + (Number(r.fee) || 0), 0),
    };
  }, [rows]);

  // =====================================================
  // PAGE STATES
  // =====================================================

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All Status");
  const [sort, setSort] = useState("Newest First");

  const [page, setPage] = useState(1);
  const [size, setSize] = useState(5);

  const [selected, setSelected] = useState([]);
  const [modal, setModal] = useState(null);

  // =====================================================
  // SAVE RENTALS
  // =====================================================

  useEffect(() => {
    try {
      localStorage.setItem(RENTALS_KEY, JSON.stringify(rows));
    } catch (error) {
      console.error("Error saving rentals:", error);
    }
  }, [rows]);

  // =====================================================
  // SAVE REMINDER HISTORY
  // =====================================================

  const saveReminderHistory = () => {
    try {
      localStorage.setItem(
        RENTAL_REMINDERS_KEY,
        JSON.stringify([...sentReminders.current]),
      );
    } catch (error) {
      console.error("Error saving reminder history:", error);
    }
  };

  // =====================================================
  // AUTOMATIC RENTAL REMINDERS
  // =====================================================

  useEffect(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    rows.forEach((rental) => {
      if (["Returned", "Cancelled", "Canceled"].includes(rental.status)) {
        return;
      }

      if (!rental.returnDate) return;

      const returnDate = new Date(`${rental.returnDate}T00:00:00`);

      if (Number.isNaN(returnDate.getTime())) return;

      returnDate.setHours(0, 0, 0, 0);

      const reminderId = `${rental.id}-${rental.returnDate}`;

      // Overdue rental
      if (returnDate < today) {
        const key = `overdue-${reminderId}`;

        if (!sentReminders.current.has(key)) {
          sentReminders.current.add(key);

          saveReminderHistory();

          addNotification({
            sourceId: `rental-overdue-${reminderId}`,
            type: "rental",
            priority: "important",
            title: "Rental Return Overdue",
            description: `${rental.dress} rental for ${rental.customer} is overdue.`,
            target: "/admin/rentals",
            icon: "alert-triangle",
          });
        }
      }

      // Due tomorrow
      else if (returnDate.getTime() === tomorrow.getTime()) {
        const key = `due-${reminderId}`;

        if (!sentReminders.current.has(key)) {
          sentReminders.current.add(key);

          saveReminderHistory();

          addNotification({
            sourceId: `rental-due-${reminderId}`,
            type: "rental",
            priority: "warning",
            title: "Rental Return Due Soon",
            description: `${rental.dress} rental for ${rental.customer} will be due tomorrow.`,
            target: "/admin/rentals",
            icon: "calendar-clock",
          });
        }
      }
    });
  }, [rows, addNotification]);

  // =====================================================
  // FILTER AND SORT
  // =====================================================

  const filtered = useMemo(() => {
    let result = rows.filter((r) => {
      const matchesStatus = status === "All Status" || r.status === status;

      const searchText =
        `${r.id} ${r.customer} ${r.dress} ${r.phone || ""}`.toLowerCase();

      const matchesSearch = searchText.includes(search.toLowerCase());

      return matchesStatus && matchesSearch;
    });

    if (sort === "Oldest First") {
      result = [...result].reverse();
    }

    if (sort === "Return Date") {
      result.sort((a, b) =>
        String(a.returnDate || "").localeCompare(String(b.returnDate || "")),
      );
    }

    if (sort === "Highest Fee") {
      result.sort((a, b) => (Number(b.fee) || 0) - (Number(a.fee) || 0));
    }

    if (sort === "Lowest Fee") {
      result.sort((a, b) => (Number(a.fee) || 0) - (Number(b.fee) || 0));
    }

    if (sort === "Customer A–Z") {
      result.sort((a, b) =>
        String(a.customer || "").localeCompare(String(b.customer || "")),
      );
    }

    return result;
  }, [rows, search, status, sort]);

  // =====================================================
  // EXPORT CSV
  // =====================================================

  const exportCSV = (list) => {
    const headers = [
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

    const data = [
      headers,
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
    ];

    const csv = data
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(","),
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "smartstock-rentals.csv";

    link.click();

    URL.revokeObjectURL(url);
  };

  // =====================================================
  // RETURN / EXTEND / CANCEL RENTAL
  // =====================================================

  const confirm = (values = {}) => {
    const rental =
      rows.find((r) => String(r.id) === String(values.rentalId)) ||
      modal?.rental;
    if (!rental) return;

    // Cancel rental (table action uses its own rental reference)
    if (modal.kind === "cancel") {
      setRows((old) => old.filter((r) => r.id !== rental.id));
      setSelected((old) => old.filter((id) => id !== rental.id));

      addNotification({
        sourceId: `rental-cancelled-${rental.id}`,
        type: "rental",
        priority: "warning",
        title: "Rental Cancelled",
        description: `Rental ${rental.id} for ${rental.customer} has been cancelled.`,
        target: "/admin/rentals",
        icon: "calendar-x",
      });

      sentReminders.current.forEach((key) => {
        if (key.includes(`-${rental.id}-`)) sentReminders.current.delete(key);
      });
      saveReminderHistory();
      setModal(null);
      return;
    }

    const { date, condition, notes } = values;
    if (!date) return;

    const startDateValue =
      rental.pickupDate || rental.reservationDate || rental.startDate;
    const duration = (() => {
      if (!startDateValue || !date) return rental.duration;
      const start = new Date(`${startDateValue}T00:00:00`);
      const end = new Date(`${date}T00:00:00`);
      const days = Math.ceil((end.getTime() - start.getTime()) / 86400000);
      return Number.isFinite(days) ? Math.max(1, days) : rental.duration;
    })();

    setRows((old) =>
      old.map((r) => {
        if (String(r.id) !== String(rental.id)) return r;
        if (modal.kind === "return") {
          return {
            ...r,
            status: "Returned",
            returnDate: date,
            duration,
            notes: `${r.notes || ""} ${condition || ""}. ${notes || ""}`.trim(),
          };
        }
        return {
          ...r,
          returnDate: date,
          duration,
          notes: `${r.notes || ""} Extension: ${notes || ""}`.trim(),
        };
      }),
    );

    sentReminders.current.forEach((key) => {
      if (key.includes(`-${rental.id}-`)) sentReminders.current.delete(key);
    });
    saveReminderHistory();

    if (modal.kind === "return") {
      addNotification({
        sourceId: `rental-returned-${rental.id}-${date}`,
        type: "rental",
        priority: "info",
        title: "Rental Returned",
        description: `${rental.dress} has been successfully returned by ${rental.customer}. Actual return date: ${date}.`,
        target: "/admin/rentals",
        icon: "check-circle",
      });
    }

    if (modal.kind === "extend") {
      addNotification({
        sourceId: `rental-extended-${rental.id}-${date}`,
        type: "rental",
        priority: "info",
        title: "Rental Extended",
        description: `The rental period for ${rental.dress} belonging to ${rental.customer} has been extended until ${date}.`,
        target: "/admin/rentals",
        icon: "calendar-clock",
      });
    }

    setModal(null);
  };

  // =====================================================
  // CONFIRM SELECTED PENDING RENTALS
  // =====================================================

  const confirmSelected = () => {
    const pendingRentals = rows.filter(
      (r) => selected.includes(r.id) && r.status === "Pending",
    );

    if (pendingRentals.length === 0) return;

    setRows((old) =>
      old.map((r) =>
        selected.includes(r.id) && r.status === "Pending"
          ? { ...r, status: "Confirmed" }
          : r,
      ),
    );

    const reservationIds = pendingRentals
      .map((r) => r.id)
      .sort()
      .join("-");

    addNotification({
      sourceId: `reservations-confirmed-${reservationIds}`,
      type: "rental",
      priority: "info",
      title: "Reservations Confirmed",
      description: `${pendingRentals.length} pending reservation(s) have been confirmed.`,
      target: "/admin/rentals",
      icon: "calendar-check",
    });

    setSelected([]);
  };

  // =====================================================
  // CHOSEN RENTAL
  // =====================================================

  const returnEligibleRentals = rows.filter(
    (r) =>
      !["Returned", "Completed", "Cancelled", "Canceled"].includes(r.status),
  );

  const extendEligibleRentals = rows.filter(
    (r) =>
      !["Returned", "Completed", "Cancelled", "Canceled"].includes(r.status),
  );

  const chosenReturn =
    returnEligibleRentals.find((r) => r.status === "Active") ||
    returnEligibleRentals[0];
  const chosenExtend =
    extendEligibleRentals.find((r) => r.status === "Active") ||
    extendEligibleRentals[0];

  // =====================================================
  // PAGINATION
  // =====================================================

  const totalPages = Math.max(1, Math.ceil(filtered.length / size));

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

  const paginatedRows = filtered.slice((page - 1) * size, page * size);

  // =====================================================
  // PAGE UI
  // =====================================================

  return (
    <div className="space-y-4">
      {/* Rental Header */}
      <RentalHeader />

      {/* Rental Summary */}
      <RentalSummary metrics={metrics} />

      {/* Quick Actions */}
      <QuickActions
        onReturn={() => {
          if (chosenReturn) {
            setModal({ kind: "return", rental: chosenReturn });
          }
        }}
        onExtend={() => {
          if (chosenExtend) {
            setModal({ kind: "extend", rental: chosenExtend });
          }
        }}
        onExport={() => exportCSV(filtered)}
      />

      {/* =================================================
          RESERVATIONS & RENTALS TABLE
      ================================================= */}

      <section
        className={`${panel} !bg-[var(--surface)] !backdrop-blur-none overflow-hidden`}
      >
        <div className="space-y-3 p-4">
          {/* Table Header */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-serif text-xl font-bold text-[var(--heading)]">
              Reservations &amp; Rentals List
            </h2>

            <button onClick={() => exportCSV(filtered)} className={light}>
              Export CSV
            </button>
          </div>

          {/* Filters */}
          <RentalFilters
            search={search}
            setSearch={(value) => {
              setSearch(value);
              setPage(1);
            }}
            status={status}
            setStatus={(value) => {
              setStatus(value);
              setPage(1);
            }}
            sort={sort}
            setSort={setSort}
          />

          {/* Selected Rentals */}
          {selected.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--light-beige)] p-3 text-sm text-[var(--heading)]">
              <b>{selected.length} selected</b>

              <button
                onClick={confirmSelected}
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

        {/* Rental Table */}
        <RentalTable
          rows={paginatedRows}
          selected={selected}
          setSelected={setSelected}
          onDelete={(rental) =>
            setModal({
              kind: "cancel",
              rental,
            })
          }
        />

        {/* Pagination */}
        <RentalPagination
          page={page}
          setPage={setPage}
          size={size}
          setSize={(value) => {
            setSize(value);
            setPage(1);
          }}
          total={filtered.length}
        />
      </section>

      {/* =================================================
          RENTAL TRENDS & RENTAL STATUS
          NOW BELOW THE TABLE
      ================================================= */}

      <RentalCharts
        rows={rows}
        onStatus={(value) => {
          setStatus(value);
          setPage(1);
        }}
      />

      {/* Rental Modal */}
      <RentalModal
        kind={modal?.kind}
        rental={modal?.rental}
        rentals={
          modal?.kind === "return"
            ? returnEligibleRentals
            : modal?.kind === "extend"
              ? extendEligibleRentals
              : []
        }
        onClose={() => setModal(null)}
        onConfirm={confirm}
      />
    </div>
  );
}
