import { useState } from "react";
import BookingForm from "./BookingForm";

function DentistCard({ dentist }) {
  const [showForm, setShowForm] = useState(false);

  return (
    <div style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
      <h3>{dentist.name}</h3>
      <p>{dentist.specialization}</p>
      <button onClick={() => setShowForm(!showForm)}>
        Book Appointment
      </button>

      {showForm && <BookingForm dentist={dentist} />}
    </div>
  );
}

export default DentistCard;