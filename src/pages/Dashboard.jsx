import { useEffect, useState } from "react";

function Dashboard() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("appointments")) || [];
    setAppointments(data);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Appointments</h2>

      {appointments.length === 0 ? (
        <p>No appointments yet</p>
      ) : (
        appointments.map((appt, index) => (
          <div key={index}>
            <p>
              {appt.patient} booked with {appt.dentist} on {appt.date}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default Dashboard;