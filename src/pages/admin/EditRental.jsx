import { useParams } from "react-router-dom";
import ReservationForm from "../../components/rentals/ReservationForm";
import { rentals } from "../../data/rentals";
export default function EditRental() {
  const { id } = useParams();
  const r = rentals.find((x) => x.id === id);
  const initial = r
    ? {
        customer: r.customer,
        dress: r.dress,
        reservationDate: r.reservationDate,
        pickupDate: r.pickupDate,
        returnDate: r.returnDate,
        fee: String(r.fee),
        deposit: String(r.deposit),
        payment: r.payment,
        notes: r.notes,
      }
    : undefined;
  return <ReservationForm mode="edit" initial={initial} />;
}
