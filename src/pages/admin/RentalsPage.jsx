import { useEffect, useMemo, useRef, useState } from "react";

import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/firebase";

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
  input,
} from "../../components/rentals/RentalUI";

import {
  UserRoundPlus,
  X,
  UserRound,
  LoaderCircle,
  Search,
  Check,
  Mail,
  ShieldCheck,
  UserX,
} from "lucide-react";

const RENTALS_KEY = "smartstock_rentals";
const RENTAL_REMINDERS_KEY = "smartstock_rental_reminders";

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

const getStaffName = (staff) =>
  staff?.name ||
  staff?.fullName ||
  staff?.displayName ||
  staff?.email ||
  "Staff";

const normalizeStaff = (document) => {
  const data = document.data();

  const role = String(data.role || "")
    .toLowerCase()
    .trim();

  const status = String(data.status || "")
    .toLowerCase()
    .trim();

  return {
    ...data,
    id: data.uid || document.id,
    uid: data.uid || document.id,
    name: data.fullName || data.name || data.email || "Staff",
    email: data.email || "",
    role,
    status,
  };
};

export default function RentalsPage() {
  const { addNotification } = useNotifications();

  const sentReminders = useRef(getSavedReminders());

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

  // STAFF
  const [staffAccounts, setStaffAccounts] = useState([]);
  const [staffLoading, setStaffLoading] = useState(false);
  const [staffError, setStaffError] = useState("");
  const [staffSearch, setStaffSearch] = useState("");

  const [assignRental, setAssignRental] = useState(null);
  const [selectedStaffId, setSelectedStaffId] = useState("");

  // PAGE STATES
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All Status");
  const [sort, setSort] = useState("Newest First");

  const [page, setPage] = useState(1);
  const [size, setSize] = useState(5);

  const [selected, setSelected] = useState([]);
  const [modal, setModal] = useState(null);

  // LOAD STAFF - SAME DATA STRUCTURE AS ASSIGN ORDER
  useEffect(() => {
    let mounted = true;

    const loadStaff = async () => {
      setStaffLoading(true);
      setStaffError("");

      try {
        const snapshot = await getDocs(collection(db, "users"));

        const staff = snapshot.docs
          .map(normalizeStaff)
          .filter(
            (user) =>
              ["staff", "manager"].includes(user.role) &&
              user.status === "active" &&
              Boolean(user.id),
          )
          .sort((a, b) => a.name.localeCompare(b.name));

        if (mounted) {
          setStaffAccounts(staff);
        }
      } catch (error) {
        console.error("Error loading staff:", error);

        if (mounted) {
          setStaffError(
            "Could not load staff members. Check your Firestore permissions.",
          );
        }
      } finally {
        if (mounted) {
          setStaffLoading(false);
        }
      }
    };

    loadStaff();

    return () => {
      mounted = false;
    };
  }, []);

  // SYNC RENTALS
  useEffect(() => {
    const syncRentals = () => {
      try {
        const saved = localStorage.getItem(RENTALS_KEY);

        if (saved === null) return;

        const parsed = JSON.parse(saved);

        if (!Array.isArray(parsed)) return;

        setRows((current) =>
          JSON.stringify(current) === JSON.stringify(parsed) ? current : parsed,
        );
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

  // SAVE RENTALS
  useEffect(() => {
    try {
      localStorage.setItem(RENTALS_KEY, JSON.stringify(rows));
    } catch (error) {
      console.error("Error saving rentals:", error);
    }
  }, [rows]);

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

  // AUTOMATIC REMINDERS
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
      } else if (returnDate.getTime() === tomorrow.getTime()) {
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

  // METRICS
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
      if (!r.returnDate || ["Returned", "Completed"].includes(r.status)) {
        return false;
      }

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

  // OPEN ASSIGN MODAL
  const handleAssignRental = (rental) => {
    setAssignRental(rental);
    setSelectedStaffId(String(rental.assignedStaffId || ""));
    setStaffSearch("");
    setStaffError("");
  };

  const closeAssignModal = () => {
    setAssignRental(null);
    setSelectedStaffId("");
    setStaffSearch("");
    setStaffError("");
  };

  // SAVE ASSIGNMENT
  const saveRentalAssignment = () => {
    if (!assignRental) return;

    const staff = selectedStaffId
      ? staffAccounts.find(
          (person) => String(person.id) === String(selectedStaffId),
        )
      : null;

    if (selectedStaffId && !staff) {
      setStaffError("Please select a valid staff member.");
      return;
    }

    const staffName = staff ? getStaffName(staff) : "";

    setRows((current) =>
      current.map((rental) =>
        String(rental.id) === String(assignRental.id)
          ? {
              ...rental,
              assignedStaffId: staff ? String(staff.id) : "",
              assignedStaffName: staffName,
              assignedStaffEmail: staff?.email || "",
              assignedStaffRole: staff?.role || "",
              assignedAt: staff ? new Date().toISOString() : "",
              assignedBy: staff ? "Admin" : "",
            }
          : rental,
      ),
    );

    addNotification({
      sourceId: `rental-assignment-${assignRental.id}-${Date.now()}`,
      type: "rental",
      priority: "info",
      title: staff ? "Rental Assigned to Staff" : "Rental Assignment Removed",
      description: staff
        ? `Rental ${assignRental.id} has been assigned to ${staffName}.`
        : `Staff assignment removed from rental ${assignRental.id}.`,
      target: "/admin/rentals",
      icon: "user-check",
    });

    closeAssignModal();
  };

  // FILTER AND SORT
  const filtered = useMemo(() => {
    let result = rows.filter((r) => {
      const matchesStatus = status === "All Status" || r.status === status;

      const searchText =
        `${r.id} ${r.customer} ${r.dress} ${r.phone || ""} ${r.assignedStaffName || ""}`.toLowerCase();

      return matchesStatus && searchText.includes(search.toLowerCase());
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

  // EXPORT CSV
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
      "Assigned Staff",
      "Assigned Staff ID",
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
        r.assignedStaffName || "",
        r.assignedStaffId || "",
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

  // RETURN / EXTEND / CANCEL
  const confirm = (values = {}) => {
    const rental =
      rows.find((r) => String(r.id) === String(values.rentalId)) ||
      modal?.rental;

    if (!rental || !modal) return;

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
        if (key.includes(`-${rental.id}-`)) {
          sentReminders.current.delete(key);
        }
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
      if (key.includes(`-${rental.id}-`)) {
        sentReminders.current.delete(key);
      }
    });

    saveReminderHistory();

    if (modal.kind === "return") {
      addNotification({
        sourceId: `rental-returned-${rental.id}-${date}`,
        type: "rental",
        priority: "info",
        title: "Rental Returned",
        description: `${rental.dress} has been returned by ${rental.customer}. Actual return date: ${date}.`,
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

  // CONFIRM SELECTED
  const confirmSelected = () => {
    const pendingRentals = rows.filter(
      (r) => selected.includes(r.id) && r.status === "Pending",
    );

    if (!pendingRentals.length) return;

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

  const returnEligibleRentals = rows.filter(
    (r) =>
      !["Returned", "Completed", "Cancelled", "Canceled"].includes(r.status),
  );

  const extendEligibleRentals = returnEligibleRentals;

  const chosenReturn =
    returnEligibleRentals.find((r) => r.status === "Active") ||
    returnEligibleRentals[0];

  const chosenExtend =
    extendEligibleRentals.find((r) => r.status === "Active") ||
    extendEligibleRentals[0];

  // PAGINATION
  const totalPages = Math.max(1, Math.ceil(filtered.length / size));

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const paginatedRows = filtered.slice((page - 1) * size, page * size);

  const visibleStaff = staffAccounts.filter((person) => {
    const value = `${person.name} ${person.email} ${person.role}`.toLowerCase();

    return value.includes(staffSearch.toLowerCase());
  });

  const selectedStaff = staffAccounts.find(
    (person) => String(person.id) === String(selectedStaffId),
  );

  return (
    <div className="space-y-4">
      <RentalHeader />

      <RentalSummary metrics={metrics} />

      <QuickActions
        onReturn={() => {
          if (chosenReturn) setModal({ kind: "return", rental: chosenReturn });
        }}
        onExtend={() => {
          if (chosenExtend) setModal({ kind: "extend", rental: chosenExtend });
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
              type="button"
              onClick={() => exportCSV(filtered)}
              className={light}
            >
              Export CSV
            </button>
          </div>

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

          {selected.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--light-beige)] p-3 text-sm text-[var(--heading)]">
              <b>{selected.length} selected</b>

              <button type="button" onClick={confirmSelected} className={light}>
                Confirm selected pending
              </button>

              <button
                type="button"
                onClick={() =>
                  exportCSV(rows.filter((r) => selected.includes(r.id)))
                }
                className={light}
              >
                Export selected
              </button>
            </div>
          )}
        </div>

        <RentalTable
          rows={paginatedRows}
          selected={selected}
          setSelected={setSelected}
          onDelete={(rental) => setModal({ kind: "cancel", rental })}
          onAssign={handleAssignRental}
        />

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

      <RentalCharts
        rows={rows}
        onStatus={(value) => {
          setStatus(value);
          setPage(1);
        }}
      />

      {/* ASSIGN STAFF MODAL */}
      {assignRental && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[var(--border)] p-5">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-[var(--light-beige)] p-3 text-[var(--primary)]">
                  <UserRoundPlus size={23} />
                </div>

                <div>
                  <h2 className="font-serif text-xl font-bold text-[var(--heading)]">
                    {assignRental.assignedStaffId
                      ? "Reassign Staff"
                      : "Assign Staff"}
                  </h2>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Select a staff member for this rental
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeAssignModal}
                className="rounded-lg p-2 text-[var(--text-secondary)] hover:bg-[var(--light-beige)]"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              <div className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--light-beige)] p-3">
                <div className="rounded-xl bg-[var(--surface)] p-3 text-[var(--primary)]">
                  <UserRound size={22} />
                </div>

                <div>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Rental reference
                  </p>
                  <p className="font-semibold text-[var(--heading)]">
                    Rental #{assignRental.id}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {assignRental.dress || "Dress rental"}
                  </p>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[var(--heading)]">
                  Search Staff
                </label>

                <div className="relative">
                  <Search
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
                  />
                  <input
                    value={staffSearch}
                    onChange={(e) => setStaffSearch(e.target.value)}
                    placeholder="Search by name, email or role..."
                    className={input + " pl-9"}
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-sm font-semibold text-[var(--heading)]">
                    Available Staff Members
                  </p>
                  <span className="text-xs text-[var(--text-secondary)]">
                    {staffAccounts.length} available
                  </span>
                </div>

                {staffLoading ? (
                  <div className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] p-8 text-sm text-[var(--text-secondary)]">
                    <LoaderCircle size={20} className="animate-spin" />
                    Loading staff members...
                  </div>
                ) : staffError ? (
                  <p className="rounded-xl bg-red-50 p-4 text-sm text-red-600 dark:bg-red-900/20 dark:text-red-300">
                    {staffError}
                  </p>
                ) : visibleStaff.length === 0 ? (
                  <p className="rounded-xl border border-[var(--border)] p-6 text-center text-sm text-[var(--text-secondary)]">
                    No active staff members found.
                  </p>
                ) : (
                  <div className="max-h-64 space-y-2 overflow-y-auto pr-1">
                    {visibleStaff.map((person) => {
                      const isSelected =
                        String(selectedStaffId) === String(person.id);

                      return (
                        <button
                          type="button"
                          key={person.id}
                          onClick={() => {
                            setSelectedStaffId(String(person.id));
                            setStaffError("");
                          }}
                          className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-all ${
                            isSelected
                              ? "border-[var(--primary)] bg-[var(--light-beige)] ring-2 ring-[var(--primary)]/20"
                              : "border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--light-beige)]"
                          }`}
                        >
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--light-beige)] text-[var(--primary)]">
                            <UserRound size={21} />
                          </div>

                          <div className="min-w-0 flex-1">
                            <p className="truncate font-semibold text-[var(--heading)]">
                              {person.name}
                            </p>

                            <p className="flex items-center gap-1 truncate text-xs text-[var(--text-secondary)]">
                              <Mail size={12} />
                              {person.email || "No email"}
                            </p>

                            <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-[var(--light-beige)] px-2 py-1 text-[10px] font-semibold capitalize text-[var(--primary)]">
                              <ShieldCheck size={11} />
                              {person.role}
                            </span>
                          </div>

                          <div
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                              isSelected
                                ? "border-[var(--primary)] bg-[var(--primary)] text-white"
                                : "border-[var(--border)] text-transparent"
                            }`}
                          >
                            <Check size={15} />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {selectedStaff && (
                <div className="rounded-xl border border-[var(--primary)]/30 bg-[var(--light-beige)] p-3">
                  <p className="text-xs text-[var(--text-secondary)]">
                    Selected staff member
                  </p>
                  <p className="font-semibold text-[var(--primary)]">
                    {selectedStaff.name}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {selectedStaff.email}
                  </p>
                </div>
              )}

              {assignRental.assignedStaffId && (
                <button
                  type="button"
                  onClick={() => setSelectedStaffId("")}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-red-600 hover:text-red-700"
                >
                  <UserX size={16} />
                  Remove current assignment
                </button>
              )}
            </div>

            <div className="flex flex-wrap justify-end gap-2 border-t border-[var(--border)] p-5">
              <button
                type="button"
                onClick={closeAssignModal}
                className={light}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={saveRentalAssignment}
                disabled={staffLoading || Boolean(staffError)}
                className={`${light} !border-[var(--primary)] !bg-[var(--primary)] !text-white hover:!bg-[var(--primary-hover)] disabled:cursor-not-allowed disabled:opacity-50`}
              >
                Save Assignment
              </button>
            </div>
          </div>
        </div>
      )}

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
