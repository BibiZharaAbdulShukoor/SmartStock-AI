import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  UserRound,
  Shirt,
  Wallet,
  Package,
  Pencil,
  Eye,
} from "lucide-react";

import { rentals as initialRentals } from "../../data/rentals";
import useDresses from "../../hooks/useDresses";

import {
  panel,
  light,
  gold,
  statusColor,
} from "../../components/rentals/RentalUI";

const RENTALS_KEY = "smartstock_rentals";

export default function RentalDetailsPage() {
  const { id } = useParams();

  const { dresses } = useDresses();

  const [rental, setRental] = useState(null);

  // Load reservation from LocalStorage
  useEffect(() => {
    const loadRental = () => {
      try {
        const saved = localStorage.getItem(RENTALS_KEY);

        const rentalList = saved !== null ? JSON.parse(saved) : initialRentals;

        if (!Array.isArray(rentalList)) {
          setRental(null);
          return;
        }

        const found = rentalList.find((item) => String(item.id) === String(id));

        setRental(found || null);
      } catch (error) {
        console.error("Error loading reservation:", error);
        setRental(null);
      }
    };

    loadRental();

    window.addEventListener("storage", loadRental);

    window.addEventListener("smartstock:data-updated", loadRental);

    return () => {
      window.removeEventListener("storage", loadRental);

      window.removeEventListener("smartstock:data-updated", loadRental);
    };
  }, [id]);

  // Find associated dress
  const dress = dresses.find(
    (item) =>
      String(item.name).toLowerCase() ===
        String(rental?.dress || "").toLowerCase() ||
      String(item.sku).toLowerCase() ===
        String(rental?.dressSku || "").toLowerCase(),
  );

  // Reservation not found
  if (!rental) {
    return (
      <main className="min-h-[60vh] flex items-center justify-center bg-[var(--background)] p-5">
        <section
          className={`${panel} w-full max-w-lg !bg-[var(--surface)] p-8 text-center`}
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--light-beige)] text-[var(--primary)]">
            <CalendarDays size={30} />
          </div>

          <h1 className="mt-5 font-serif text-2xl font-bold text-[var(--heading)]">
            Reservation Not Found
          </h1>

          <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
            The reservation you are looking for does not exist or may have been
            deleted. Please return to the rentals list and select a valid
            reservation.
          </p>

          <Link to="/admin/rentals" className={`${gold} mt-6`}>
            <ArrowLeft size={17} />
            Back to Rentals
          </Link>
        </section>
      </main>
    );
  }

  const formatMoney = (value) =>
    Number(value || 0).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  const formatDate = (date) => {
    if (!date) return "Not specified";

    const parsed = new Date(`${date}T12:00:00`);

    if (Number.isNaN(parsed.getTime())) return date;

    return parsed.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const reservationItems = [
    ["Reservation ID", rental.id],
    ["Reservation Status", rental.status || "Pending"],
    ["Reservation Date", formatDate(rental.reservationDate)],
    ["Pickup Date", formatDate(rental.pickupDate)],
    ["Expected Return", formatDate(rental.returnDate)],
    ["Rental Duration", `${rental.duration || 0} Days`],
    ["Rental Fee", `$${formatMoney(rental.fee)}`],
    ["Deposit", `$${formatMoney(rental.deposit)}`],
    ["Payment Status", rental.payment || "Pending"],
  ];
  const dressItems = dress
    ? [
        ["SKU / Product Code", dress.sku || "—"],
        ["Category", dress.category || "—"],
        ["Size", dress.size || "—"],
        ["Color", dress.color || "—"],
        ["Price", `$${formatMoney(dress.price)}`],
        ["Available Quantity", dress.quantity ?? "—"],
        ["Date Added", dress.createdAt || "—"],
      ]
    : [];

  return (
    <main className="space-y-6 p-4 transition-colors duration-300 sm:p-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            to="/admin/rentals"
            className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary)] transition-colors hover:text-[var(--primary-hover)]"
          >
            <ArrowLeft size={17} />
            Back to Rentals
          </Link>

          <h1 className="font-serif text-3xl font-bold text-[var(--heading)]">
            Reservation Details
          </h1>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Reservation Reference: {rental.id}
          </p>
        </div>

        <Link to={`/admin/rentals/${rental.id}/edit`} className={gold}>
          <Pencil size={16} />
          Edit Reservation
        </Link>
      </div>

      {/* Main Content */}
      <div className="grid gap-5 xl:grid-cols-2">
        {/* Customer & Dress */}
        <section
          className={`${panel} !bg-[var(--surface)] !backdrop-blur-none overflow-hidden`}
        >
          {/* Dress Image */}
          <div className="bg-[var(--light-beige)] p-5">
            <img
              src={
                dress?.image ||
                rental.image ||
                "https://placehold.co/600x800?text=Dress"
              }
              alt={dress?.name || rental.dress}
              className="h-[350px] w-full rounded-xl object-cover"
              onError={(e) => {
                e.currentTarget.src = "https://placehold.co/600x800?text=Dress";
              }}
            />
          </div>

          <div className="space-y-5 p-5 sm:p-7">
            {/* Dress Information */}
            <div>
              <div className="flex items-center gap-2 text-[var(--primary)]">
                <Shirt size={19} />

                <p className="text-xs font-semibold uppercase tracking-[0.15em]">
                  Dress Information
                </p>
              </div>

              <h2 className="mt-3 font-serif text-2xl font-bold text-[var(--heading)]">
                {dress?.name || rental.dress}
              </h2>

              {dress && (
                <p className="mt-2 text-lg font-semibold text-[var(--primary)]">
                  ${formatMoney(dress.price)}
                </p>
              )}

              {dress?.description && (
                <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
                  {dress.description}
                </p>
              )}
            </div>

            {/* SKU Link */}
            {dress && (
              <Link
                to={`/admin/dresses/${dress.id}`}
                className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--light-beige)] p-4 transition-colors hover:border-[var(--primary)]"
              >
                <div>
                  <p className="text-xs text-[var(--text-secondary)]">
                    SKU / Product Code
                  </p>

                  <p className="mt-1 font-bold text-[var(--primary)]">
                    {dress.sku}
                  </p>

                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    Click to view complete dress details
                  </p>
                </div>

                <Eye size={20} className="text-[var(--primary)]" />
              </Link>
            )}

            {/* Customer Information */}
            <div className="border-t border-[var(--border)] pt-5">
              <div className="flex items-center gap-2 text-[var(--primary)]">
                <UserRound size={19} />

                <p className="text-xs font-semibold uppercase tracking-[0.15em]">
                  Customer Information
                </p>
              </div>

              <div className="mt-4 flex items-center gap-4">
                <img
                  src={
                    rental.avatar || "https://placehold.co/100x100?text=User"
                  }
                  alt={rental.customer}
                  className="h-14 w-14 rounded-full border border-[var(--border)] object-cover"
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://placehold.co/100x100?text=User";
                  }}
                />

                <div>
                  <h3 className="font-semibold text-[var(--heading)]">
                    {rental.customer}
                  </h3>

                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {rental.phone || "No phone number provided"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Reservation Information */}
        <section
          className={`${panel} !bg-[var(--surface)] !backdrop-blur-none p-5 sm:p-7`}
        >
          <div className="flex items-center gap-2 text-[var(--primary)]">
            <CalendarDays size={20} />

            <h2 className="font-serif text-xl font-bold text-[var(--heading)]">
              Rental Information
            </h2>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {reservationItems.map(([label, value]) => (
              <div
                key={label}
                className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-3"
              >
                <p className="text-xs text-[var(--text-secondary)]">{label}</p>

                <p className="mt-2 break-words text-sm font-semibold text-[var(--heading)]">
                  {label === "Payment Status" ||
                  label === "Reservation Status" ? (
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusColor(value)}`}
                    >
                      {value}
                    </span>
                  ) : (
                    value
                  )}
                </p>
              </div>
            ))}
          </div>

          {/* Payment Summary */}
          <div className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--light-beige)] p-5">
            <div className="flex items-center gap-2 text-[var(--primary)]">
              <Wallet size={20} />

              <h3 className="font-semibold text-[var(--heading)]">
                Payment Summary
              </h3>
            </div>

            <div className="mt-4 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-[var(--text-secondary)]">Rental Fee</span>

                <span className="font-semibold text-[var(--heading)]">
                  ${formatMoney(rental.fee)}
                </span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-[var(--text-secondary)]">Deposit</span>

                <span className="font-semibold text-[var(--heading)]">
                  ${formatMoney(rental.deposit)}
                </span>
              </div>

              <div className="flex justify-between border-t border-[var(--border)] pt-3">
                <span className="font-semibold text-[var(--heading)]">
                  Total
                </span>

                <span className="text-lg font-bold text-[var(--primary)]">
                  $
                  {formatMoney(
                    Number(rental.fee || 0) + Number(rental.deposit || 0),
                  )}
                </span>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className="mt-5 rounded-xl border border-[var(--border)] bg-[var(--background)] p-4">
            <h3 className="font-semibold text-[var(--heading)]">
              Additional Notes
            </h3>

            <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
              {rental.notes || "No additional notes."}
            </p>
          </div>
        </section>
      </div>

      {/* Complete Dress Details */}
      {dress && (
        <section
          className={`${panel} !bg-[var(--surface)] !backdrop-blur-none p-5 sm:p-7`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Package size={21} className="text-[var(--primary)]" />

              <h2 className="font-serif text-xl font-bold text-[var(--heading)]">
                Complete Dress Details
              </h2>
            </div>

            <Link to={`/admin/dresses/${dress.id}`} className={light}>
              <Eye size={16} />
              View Dress
            </Link>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {dressItems.map(([label, value]) => (
              <div
                key={label}
                className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-4"
              >
                <p className="text-xs text-[var(--text-secondary)]">{label}</p>

                <p className="mt-2 break-words font-semibold text-[var(--heading)]">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
