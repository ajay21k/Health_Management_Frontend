import { assignDoctor } from "../api";

export default function PatientList({ patients, refresh }) {

  return (
    <div>
      {patients.map((p) => (
        <div key={p.id} style={{
          border: "1px solid gray",
          padding: "10px",
          marginBottom: "10px"
        }}>

          <h3>{p.name}</h3>
          <p>DOB: {p.dob}</p>
          <p>Issue: {p.healthIssue}</p>

          {p.doctor ? (
            <p>
              Doctor: {p.doctor.Dname} ({p.doctor.specialization})
            </p>
          ) : (
            <button onClick={async () => {
              await assignDoctor(p.id);
              refresh();
            }}>
              Assign Doctor
            </button>
          )}

        </div>
      ))}
    </div>
  );
}