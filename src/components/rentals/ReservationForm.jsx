import { useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Save,
  CalendarDays,
  Wallet,
  CheckCircle2,
  ClipboardList,
  ArrowRight,
} from "lucide-react";

import { rentals as sampleRentals } from "../../data/rentals";
import useNotifications from "../../hooks/useNotifications";

const RENTALS_KEY = "smartstock_rentals";

const blank = {
  customer: "",
  dress: "",
  reservationDate: "",
  pickupDate: "",
  returnDate: "",
  fee: "",
  deposit: "",
  payment: "Pending",
  notes: "",
};

const panel =
  "rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow)] transition-all duration-300";

const input =
  "mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--heading)] outline-none transition-all duration-300 focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/20 disabled:cursor-not-allowed disabled:opacity-60";

const gold =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-[var(--surface)] transition-all duration-300 hover:bg-[var(--primary-hover)] disabled:cursor-not-allowed disabled:opacity-60";

const light =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--heading)] transition-all duration-300 hover:bg-[var(--light-beige)]";

const getToday = () => {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const addDays = (dateString, amount) => {
  if (!dateString) return "";

  const date = new Date(`${dateString}T12:00:00`);

  if (Number.isNaN(date.getTime())) return "";

  date.setDate(date.getDate() + amount);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const calculateDays = (pickup, returned) => {
  if (!pickup || !returned) return 0;

  const start = new Date(`${pickup}T12:00:00`);
  const end = new Date(`${returned}T12:00:00`);

  if (
    Number.isNaN(start.getTime()) ||
    Number.isNaN(end.getTime()) ||
    end <= start
  ) {
    return 0;
  }

  return Math.round((end - start) / 86400000);
};

const formatMoney = (amount) =>
  new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);

const formatDate = (dateString) => {
  if (!dateString) return "Not specified";

  const date = new Date(`${dateString}T12:00:00`);

  if (Number.isNaN(date.getTime())) return dateString;

  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

const getRentals = () => {
  const saved = localStorage.getItem(RENTALS_KEY);

  if (saved === null) {
    return [...sampleRentals];
  }

  const parsed = JSON.parse(saved);

  if (!Array.isArray(parsed)) {
    throw new Error("Invalid rentals data.");
  }

  return parsed;
};

export default function ReservationForm({ mode = "new", initial = blank }) {
  const [form, setForm] = useState(() => ({
    ...blank,
    ...initial,
  }));

  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [successData, setSuccessData] = useState(null);

  const submittingRef = useRef(false);

  const nav = useNavigate();
  const { addNotification } = useNotifications();

  const today = getToday();

  // Allow the original past reservation date when editing
  const minimumReservationDate =
    mode === "edit" &&
    initial?.reservationDate &&
    initial.reservationDate < today
      ? initial.reservationDate
      : today;

  // Rental duration
  const days = useMemo(
    () => calculateDays(form.pickupDate, form.returnDate),
    [form.pickupDate, form.returnDate],
  );

  // Payment calculations
  const fee = Math.max(0, Number(form.fee) || 0);

  const deposit = Math.round(fee * 0.3 * 100) / 100;

  const remaining = Math.round((fee - deposit) * 100) / 100;

  // Date restrictions
  const minimumPickupDate = form.reservationDate || today;

  const minimumReturnDate = form.pickupDate ? addDays(form.pickupDate, 1) : "";

  // =====================================================
  // HANDLE INPUT CHANGES
  // =====================================================

  const change = (e) => {
    const { name, value } = e.target;

    setError("");

    setForm((previous) => {
      const updated = {
        ...previous,
        [name]: value,
      };

      if (name === "reservationDate") {
        if (updated.pickupDate && updated.pickupDate < value) {
          updated.pickupDate = "";
          updated.returnDate = "";
        }
      }

      if (name === "pickupDate") {
        if (updated.returnDate && updated.returnDate <= value) {
          updated.returnDate = "";
        }
      }

      return updated;
    });
  };

  // =====================================================
  // VALIDATION
  // =====================================================

  const validateForm = () => {
    if (!form.customer.trim()) {
      return "Please enter the customer's full name.";
    }

    if (!form.dress.trim()) {
      return "Please select a dress.";
    }

    if (!form.reservationDate) {
      return "Please select a reservation date.";
    }

    if (form.reservationDate < minimumReservationDate) {
      return "Reservation date cannot be in the past.";
    }

    if (!form.pickupDate) {
      return "Please select a pickup date.";
    }

    if (form.pickupDate < form.reservationDate) {
      return "Pickup date cannot be before the reservation date.";
    }

    if (!form.returnDate) {
      return "Please select a return date.";
    }

    if (form.returnDate <= form.pickupDate) {
      return "Return date must be after the pickup date.";
    }

    if (!Number.isFinite(Number(form.fee)) || fee <= 0) {
      return "Rental price must be greater than zero.";
    }

    if (days < 1) {
      return "Rental duration must be at least one day.";
    }

    if (!["Pending", "Partial", "Paid", "Unpaid"].includes(form.payment)) {
      return "Please select a valid payment status.";
    }

    return "";
  };

  // =====================================================
  // SAVE RESERVATION
  // =====================================================

  const handleSubmit = (e) => {
    e.preventDefault();

    if (submittingRef.current) return;

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    submittingRef.current = true;
    setSaving(true);
    setError("");

    try {
      const currentRentals = getRentals();

      const rentalData = {
        customer: form.customer.trim(),
        dress: form.dress.trim(),
        reservationDate: form.reservationDate,
        pickupDate: form.pickupDate,
        returnDate: form.returnDate,
        duration: days,
        fee,
        deposit,
        payment: form.payment,
        notes: form.notes.trim(),
      };

      let savedRental;
      let updatedRentals;
      let notificationTitle;
      let notificationDescription;
      let notificationSource;

      // ==========================================
      // EDIT EXISTING RESERVATION
      // ==========================================

      if (mode === "edit" && initial?.id) {
        const exists = currentRentals.some(
          (rental) => String(rental.id) === String(initial.id),
        );

        if (!exists) {
          throw new Error("Reservation not found.");
        }

        updatedRentals = currentRentals.map((rental) =>
          String(rental.id) === String(initial.id)
            ? {
                ...rental,
                ...rentalData,
              }
            : rental,
        );

        savedRental = updatedRentals.find(
          (rental) => String(rental.id) === String(initial.id),
        );

        notificationTitle = "Reservation Updated";

        notificationDescription = `${rentalData.customer} has updated the reservation for ${rentalData.dress}.`;

        notificationSource = `reservation-updated-${initial.id}-${Date.now()}`;
      } else {
        // ==========================================
        // CREATE NEW RESERVATION
        // ==========================================

        savedRental = {
          id: `R-${Date.now()}`,
          ...rentalData,
          avatar: "",
          phone: "",
          image: "",
          status: "Pending",
        };

        updatedRentals = [savedRental, ...currentRentals];

        notificationTitle = "New Reservation Created";

        notificationDescription = `${savedRental.customer} has reserved ${savedRental.dress}.`;

        notificationSource = `reservation-created-${savedRental.id}`;
      }

      // Save to LocalStorage first
      localStorage.setItem(RENTALS_KEY, JSON.stringify(updatedRentals));

      // Create notification after successful save
      addNotification({
        sourceId: notificationSource,
        type: "rental",
        priority: "info",
        title: notificationTitle,
        description: notificationDescription,
        createdAt: new Date().toISOString(),
        target: "/admin/rentals",
        icon: "calendar-check",
      });

      // Show success page
      setSuccessData({
        id: savedRental.id,
        customer: savedRental.customer,
        dress: savedRental.dress,
        reservationDate: savedRental.reservationDate,
        pickupDate: savedRental.pickupDate,
        returnDate: savedRental.returnDate,
        duration: savedRental.duration,
        fee: savedRental.fee,
        deposit: savedRental.deposit,
        remaining:
          Math.round((savedRental.fee - savedRental.deposit) * 100) / 100,
        mode,
      });
    } catch (err) {
      console.error("Error saving reservation:", err);

      setError(err.message || "Unable to save reservation. Please try again.");
    } finally {
      submittingRef.current = false;
      setSaving(false);
    }
  };

  // =====================================================
  // SUCCESS PAGE
  // =====================================================

  if (successData) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[var(--background)] p-4 text-[var(--heading)] transition-colors duration-300 sm:p-6">
        <div className={`${panel} w-full max-w-2xl p-6 text-center sm:p-9`}>
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[var(--light-beige)] text-[var(--primary)]">
            <CheckCircle2 size={46} strokeWidth={1.7} />
          </div>

          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
            SmartStock AI / Confirmation
          </p>

          <h1 className="mt-2 font-serif text-3xl font-bold text-[var(--heading)] sm:text-4xl">
            {successData.mode === "edit"
              ? "Reservation Updated!"
              : "Reservation Confirmed!"}
          </h1>

          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[var(--text-secondary)]">
            {successData.mode === "edit"
              ? "The reservation information has been updated successfully."
              : "Your reservation has been saved successfully. The booking details are shown below."}
          </p>

          <div className="mt-7 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-5 text-left">
            <div className="mb-4 flex items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
              <div>
                <p className="text-xs text-[var(--text-secondary)]">
                  Reservation Reference
                </p>

                <p className="mt-1 font-semibold text-[var(--primary)]">
                  {successData.id}
                </p>
              </div>

              <ClipboardList size={27} className="text-[var(--primary)]" />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs text-[var(--text-secondary)]">Customer</p>
                <p className="mt-1 font-semibold">{successData.customer}</p>
              </div>

              <div>
                <p className="text-xs text-[var(--text-secondary)]">Dress</p>
                <p className="mt-1 font-semibold">{successData.dress}</p>
              </div>

              <div>
                <p className="text-xs text-[var(--text-secondary)]">
                  Reservation Date
                </p>
                <p className="mt-1 text-sm font-medium">
                  {formatDate(successData.reservationDate)}
                </p>
              </div>

              <div>
                <p className="text-xs text-[var(--text-secondary)]">
                  Pickup Date
                </p>
                <p className="mt-1 text-sm font-medium">
                  {formatDate(successData.pickupDate)}
                </p>
              </div>

              <div>
                <p className="text-xs text-[var(--text-secondary)]">
                  Return Date
                </p>
                <p className="mt-1 text-sm font-medium">
                  {formatDate(successData.returnDate)}
                </p>
              </div>

              <div>
                <p className="text-xs text-[var(--text-secondary)]">
                  Rental Duration
                </p>
                <p className="mt-1 text-sm font-medium">
                  {successData.duration} Days
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2 border-t border-[var(--border)] pt-4">
              <div>
                <p className="text-xs text-[var(--text-secondary)]">Total</p>
                <p className="mt-1 text-sm font-bold">
                  ${formatMoney(successData.fee)}
                </p>
              </div>

              <div>
                <p className="text-xs text-[var(--text-secondary)]">
                  Deposit 30%
                </p>
                <p className="mt-1 text-sm font-bold text-[var(--primary)]">
                  ${formatMoney(successData.deposit)}
                </p>
              </div>

              <div>
                <p className="text-xs text-[var(--text-secondary)]">
                  Remaining
                </p>
                <p className="mt-1 text-sm font-bold">
                  ${formatMoney(successData.remaining)}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => nav("/admin/rentals")}
              className={gold}
            >
              View All Reservations
              <ArrowRight size={17} />
            </button>

            <Link to="/admin/rentals" className={light}>
              Back to Rentals
            </Link>
          </div>
        </div>
      </main>
    );
  }

  // =====================================================
  // FORM UI
  // =====================================================

  return (
    <form
      onSubmit={handleSubmit}
      className={`${panel} mx-auto max-w-5xl p-5 md:p-7`}
    >
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="font-serif text-2xl font-bold text-[var(--heading)]">
            {mode === "edit" ? "Edit Reservation" : "New Reservation"}
          </h1>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Enter customer, dress and rental details.
          </p>
        </div>

        <Link to="/admin/rentals" className={light}>
          <ArrowLeft size={16} />
          Back
        </Link>
      </div>

      {/* Error */}
      {error && (
        <div
          role="alert"
          className="mb-5 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {/* Customer and Dress */}
      <div className="mb-6">
        <h2 className="mb-4 flex items-center gap-2 font-semibold text-[var(--heading)]">
          <CalendarDays size={18} />
          Customer & Dress Information
        </h2>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="text-sm font-semibold text-[var(--heading)]">
            Customer Name
            <input
              required
              type="text"
              name="customer"
              value={form.customer}
              onChange={change}
              placeholder="Enter customer full name"
              maxLength={100}
              className={input}
            />
          </label>

          <label className="text-sm font-semibold text-[var(--heading)]">
            Dress Name
            <select
              required
              name="dress"
              value={form.dress}
              onChange={change}
              className={input}
            >
              <option value="">Select a dress</option>

              {[
                "Royal Evening Gown",
                "Elegant Party Dress",
                "Classic Bridal Gown",
                "Lavender Dream Dress",
                "Golden Party Dress",
              ].map((dress) => (
                <option key={dress} value={dress}>
                  {dress}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {/* Rental Dates */}
      <div className="mb-6 border-t border-[var(--border)] pt-6">
        <h2 className="mb-4 flex items-center gap-2 font-semibold text-[var(--heading)]">
          <CalendarDays size={18} />
          Rental Dates
        </h2>

        <div className="grid gap-4 md:grid-cols-3">
          <label className="text-sm font-semibold text-[var(--heading)]">
            Reservation Date
            <input
              required
              type="date"
              name="reservationDate"
              min={minimumReservationDate}
              value={form.reservationDate}
              onChange={change}
              className={input}
            />
            <span className="mt-1 block text-xs font-normal text-[var(--text-secondary)]">
              The day the booking is created.
            </span>
          </label>

          <label className="text-sm font-semibold text-[var(--heading)]">
            Pickup Date
            <input
              required
              type="date"
              name="pickupDate"
              min={minimumPickupDate}
              value={form.pickupDate}
              onChange={change}
              disabled={!form.reservationDate}
              className={input}
            />
            <span className="mt-1 block text-xs font-normal text-[var(--text-secondary)]">
              Must be on or after the reservation date.
            </span>
          </label>

          <label className="text-sm font-semibold text-[var(--heading)]">
            Return Date
            <input
              required
              type="date"
              name="returnDate"
              min={minimumReturnDate || undefined}
              value={form.returnDate}
              onChange={change}
              disabled={!form.pickupDate}
              className={input}
            />
            <span className="mt-1 block text-xs font-normal text-[var(--text-secondary)]">
              Must be at least one day after pickup.
            </span>
          </label>
        </div>

        {/* Duration */}
        <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--light-beige)] p-4">
          <p className="text-xs text-[var(--text-secondary)]">
            Rental Duration
          </p>

          <p className="mt-1 text-2xl font-bold text-[var(--heading)]">
            {days} {days === 1 ? "Day" : "Days"}
          </p>

          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Calculated automatically from pickup and return dates.
          </p>
        </div>
      </div>

      {/* Payment */}
      <div className="border-t border-[var(--border)] pt-6">
        <h2 className="mb-4 flex items-center gap-2 font-semibold text-[var(--heading)]">
          <Wallet size={18} />
          Payment Information
        </h2>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="text-sm font-semibold text-[var(--heading)]">
            Total Rental Price ($)
            <input
              required
              type="number"
              min="0.01"
              step="0.01"
              name="fee"
              value={form.fee}
              onChange={change}
              placeholder="Enter total rental price"
              className={input}
            />
          </label>

          <label className="text-sm font-semibold text-[var(--heading)]">
            Required Deposit (30%)
            <input
              type="text"
              value={formatMoney(deposit)}
              readOnly
              className={input}
            />
          </label>

          <div className="rounded-xl border border-[var(--border)] bg-[var(--light-beige)] p-3">
            <p className="text-xs text-[var(--text-secondary)]">
              Remaining Balance (70%)
            </p>

            <p className="mt-1 text-xl font-bold text-[var(--heading)]">
              ${formatMoney(remaining)}
            </p>
          </div>

          <label className="text-sm font-semibold text-[var(--heading)]">
            Payment Status
            <select
              name="payment"
              value={form.payment}
              onChange={change}
              className={input}
            >
              {["Pending", "Partial", "Paid", "Unpaid"].map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>
        </div>

        <p className="mt-3 text-xs leading-5 text-[var(--text-secondary)]">
          A 30% deposit is required to secure the reservation. The remaining 70%
          must be paid according to the boutique's payment policy.
        </p>
      </div>

      {/* Notes */}
      <div className="mt-6 border-t border-[var(--border)] pt-6">
        <label className="text-sm font-semibold text-[var(--heading)]">
          Additional Notes
          <textarea
            name="notes"
            value={form.notes}
            onChange={change}
            placeholder="Write special requests or additional details..."
            rows="4"
            maxLength={1000}
            className={input + " resize-none"}
          />
        </label>
      </div>

      {/* Actions */}
      <div className="mt-6 flex flex-wrap justify-end gap-2">
        <Link to="/admin/rentals" className={light}>
          Cancel
        </Link>

        <button type="submit" disabled={saving} className={gold}>
          <Save size={16} />

          {saving
            ? "Saving..."
            : mode === "edit"
              ? "Update Reservation"
              : "Save Reservation"}
        </button>
      </div>
    </form>
  );
}
