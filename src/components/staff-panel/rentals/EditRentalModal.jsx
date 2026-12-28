import { useEffect, useState } from "react";
import { X, Pencil } from "lucide-react";

export default function EditRentalModal({ rental, onClose, onSave }) {
  const [customer, setCustomer] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setCustomer(
      typeof rental.customer === "object"
        ? rental.customer?.name || ""
        : rental.customer || rental.customerName || ""
    );
    setPickupDate(rental.pickupDate || "");
    setReturnDate(rental.returnDate || "");
    setNotes(rental.notes || "");
  }, [rental]);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!customer.trim()) {
      setError("Customer name is required.");
      return;
    }

    if (!pickupDate || !returnDate) {
      setError("Please select both rental dates.");
      return;
    }

    if (returnDate <= pickupDate) {
      setError("Return date must be after pickup date.");
      return;
    }

    setError("");

    const start = new Date(`${pickupDate}T00:00:00`);
    const end = new Date(`${returnDate}T00:00:00`);
    const duration = Math.round((end - start) / 86400000);

    onSave({
      customer: customer.trim(),
      pickupDate,
      returnDate,
      duration,
      notes: notes.trim(),
    });
  };

  const inputClass =
    "mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-3 text-sm text-[var(--heading)] outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/10";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/40 p-4 backdrop-blur-sm">
      <div className="my-auto w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[var(--light-beige)] p-2.5 text-[var(--primary)]">
              <Pencil size={19} />
            </div>
            <div>
              <h2 className="font-semibold text-[var(--heading)]">
                Edit Rental
              </h2>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                Rental #{rental.id}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close edit rental"
            className="rounded-lg p-2 text-[var(--text-secondary)] transition hover:bg-[var(--light-beige)]"
          >
            <X size={19} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-5">
          <div>
            <label className="text-sm font-medium text-[var(--heading)]">
              Customer Name
            </label>
            <input
              value={customer}
              onChange={(event) => setCustomer(event.target.value)}
              className={inputClass}
              placeholder="Enter customer name"
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium text-[var(--heading)]">
              Dress
            </label>
            <input
              value={
                typeof rental.dress === "object"
                  ? rental.dress?.name || ""
                  : rental.dress || rental.dressName || ""
              }
              readOnly
              className={`${inputClass} cursor-not-allowed opacity-70`}
            />
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Dress selection cannot be changed from the staff panel.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-sm font-medium text-[var(--heading)]">
                Pickup Date
              </label>
              <input
                type="date"
                value={pickupDate}
                onChange={(event) => setPickupDate(event.target.value)}
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="text-sm font-medium text-[var(--heading)]">
                Return Date
              </label>
              <input
                type="date"
                min={pickupDate || undefined}
                value={returnDate}
                onChange={(event) => setReturnDate(event.target.value)}
                className={inputClass}
                required
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-[var(--heading)]">
              Notes
            </label>
            <textarea
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              rows={3}
              className={inputClass}
              placeholder="Add rental notes..."
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-3 border-t border-[var(--border)] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-semibold text-[var(--heading)] transition hover:bg-[var(--light-beige)]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--hover)]"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
