import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import { rentals as sampleRentals } from "../../data/rentals";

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

// Theme-based styles
const panel =
  "bg-[var(--surface)] border border-[var(--border)] rounded-2xl shadow-[var(--shadow)] transition-all duration-300";

const input =
  "w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--heading)] outline-none transition-all duration-300 focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/20";

const gold =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-[var(--surface)] transition-all duration-300 hover:bg-[var(--primary-hover)]";

const light =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--heading)] transition-all duration-300 hover:bg-[var(--light-beige)]";

export default function ReservationForm({ mode = "new", initial = blank }) {
  const [form, setForm] = useState({ ...blank, ...initial });
  const nav = useNavigate();

  const change = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const days = Math.max(
    0,
    Math.ceil(
      (new Date(form.returnDate) - new Date(form.pickupDate)) / 86400000,
    ),
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    try {
      const savedRentals = localStorage.getItem("smartstock_rentals");

      const currentRentals = savedRentals
        ? JSON.parse(savedRentals)
        : sampleRentals;

      if (!Array.isArray(currentRentals)) {
        throw new Error("Invalid rentals data");
      }

      if (mode === "edit" && initial?.id) {
        const updatedRentals = currentRentals.map((rental) =>
          rental.id === initial.id
            ? {
                ...rental,
                ...form,
                duration: days,
                fee: Number(form.fee),
                deposit: Number(form.deposit),
              }
            : rental,
        );

        localStorage.setItem(
          "smartstock_rentals",
          JSON.stringify(updatedRentals),
        );

        alert("Reservation updated successfully!");
      } else {
        const newRental = {
          id: `R-${Date.now()}`,
          customer: form.customer.trim(),
          avatar: "https://i.pravatar.cc/80?img=47",
          phone: "Not provided",
          dress: form.dress.trim(),
          image: "",
          reservationDate: form.reservationDate,
          pickupDate: form.pickupDate,
          returnDate: form.returnDate,
          duration: days,
          fee: Number(form.fee),
          deposit: Number(form.deposit),
          payment: form.payment,
          status: "Pending",
          notes: form.notes,
        };

        const updatedRentals = [newRental, ...currentRentals];

        localStorage.setItem(
          "smartstock_rentals",
          JSON.stringify(updatedRentals),
        );

        alert("Reservation saved successfully!");
      }

      nav("/admin/rentals");
    } catch (error) {
      console.error("Error saving reservation:", error);
      alert("Unable to save reservation. Please try again.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`${panel} mx-auto max-w-5xl p-5 md:p-7`}
    >
      {/* Header */}
      <div className="mb-6 flex justify-between">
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

      {/* Form Fields */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Customer Name */}
        <label className="text-sm font-semibold text-[var(--heading)]">
          Customer Name
          <input
            required
            type="text"
            name="customer"
            value={form.customer}
            onChange={change}
            placeholder="Enter customer name"
            className={input + " mt-1"}
          />
        </label>

        {/* Dress Name */}
        <label className="text-sm font-semibold text-[var(--heading)]">
          Dress Name
          <select
            required
            name="dress"
            value={form.dress}
            onChange={change}
            className={input + " mt-1"}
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
        {/* Dates */}
        {[
          ["reservationDate", "Reservation Date"],
          ["pickupDate", "Pickup Date"],
          ["returnDate", "Return Date"],
        ].map(([name, label]) => (
          <label
            key={name}
            className="text-sm font-semibold text-[var(--heading)]"
          >
            {label}

            <input
              required
              type="date"
              name={name}
              value={form[name]}
              onChange={change}
              className={input + " mt-1"}
            />
          </label>
        ))}

        {/* Rental Duration */}
        <div className="rounded-xl border border-[var(--border)] bg-[var(--light-beige)] p-3 transition-all duration-300">
          <p className="text-xs text-[var(--text-secondary)]">
            Rental Duration
          </p>

          <p className="mt-1 text-xl font-bold text-[var(--heading)]">
            {days} days
          </p>
        </div>

        {/* Price */}
        <label className="text-sm font-semibold text-[var(--heading)]">
          Rental Price ($)
          <input
            required
            type="number"
            min="0"
            name="fee"
            value={form.fee}
            onChange={change}
            placeholder="Enter rental price"
            className={input + " mt-1"}
          />
        </label>

        {/* Deposit */}
        <label className="text-sm font-semibold text-[var(--heading)]">
          Deposit ($)
          <input
            required
            type="number"
            min="0"
            name="deposit"
            value={form.deposit}
            onChange={change}
            placeholder="Enter deposit amount"
            className={input + " mt-1"}
          />
        </label>

        {/* Payment Status */}
        <label className="text-sm font-semibold text-[var(--heading)]">
          Payment Status
          <select
            name="payment"
            value={form.payment}
            onChange={change}
            className={input + " mt-1"}
          >
            {["Pending", "Paid", "Partial", "Unpaid"].map((x) => (
              <option key={x} value={x}>
                {x}
              </option>
            ))}
          </select>
        </label>

        {/* Notes */}
        <label className="text-sm font-semibold text-[var(--heading)] md:col-span-2">
          Notes
          <textarea
            name="notes"
            value={form.notes}
            onChange={change}
            placeholder="Write additional notes..."
            rows="4"
            className={input + " mt-1 resize-none"}
          />
        </label>
      </div>

      {/* Actions */}
      <div className="mt-6 flex justify-end gap-2">
        <Link to="/admin/rentals" className={light}>
          Cancel
        </Link>

        <button type="submit" className={gold}>
          <Save size={16} />

          {mode === "edit" ? "Update Reservation" : "Save Reservation"}
        </button>
      </div>
    </form>
  );
}
