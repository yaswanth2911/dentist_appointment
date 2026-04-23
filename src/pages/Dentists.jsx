import { dentistsData } from "../data";
import DentistCard from "../components/DentistCard";

function Dentists() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Available Dentists</h2>
      {dentistsData.map((dentist) => (
        <DentistCard key={dentist.id} dentist={dentist} />
      ))}
    </div>
  );
}

export default Dentists;