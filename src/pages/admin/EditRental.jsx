import { useParams, useNavigate } from "react-router-dom";
import ReservationForm from "../../components/rentals/ReservationForm";
import { rentals as sampleRentals } from "../../data/rentals";

const RENTALS_KEY = "smartstock_rentals";

function getRentals() {
  try {
    const saved = localStorage.getItem(RENTALS_KEY);

    if (saved !== null) {
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    }

    return sampleRentals;
  } catch (error) {
    console.error("Error loading rentals:", error);
    return sampleRentals;
  }
}

export default function EditRental() {
  const { id } = useParams();
  const navigate = useNavigate();

  const rental = getRentals().find((item) => String(item.id) === String(id));

  if (!rental) {
    return (
      <main className="min-h-screen p-8 text-[var(--heading)]">
        <h2 className="text-xl font-semibold">Reservation Not Found</h2>

        <button
          onClick={() => navigate("/admin/rentals")}
          className="mt-4 text-[var(--primary)] underline"
        >
          Back to Rentals
        </button>
      </main>
    );
  }

  const initial = {
    ...rental,
    id: rental.id,
    customer: rental.customer || "",
    dress: rental.dress || "",
    reservationDate: rental.reservationDate || "",
    pickupDate: rental.pickupDate || "",
    returnDate: rental.returnDate || "",
    fee: String(rental.fee ?? ""),
    deposit: String(rental.deposit ?? ""),
    payment: rental.payment || "Pending",
    notes: rental.notes || "",
  };

  return <ReservationForm mode="edit" initial={initial} />;
}
