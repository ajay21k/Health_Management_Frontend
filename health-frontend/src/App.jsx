import { useEffect, useState } from "react";
import { getPatients } from "./api";
import PatientForm from "./Component/PatientForm";
import PatientList from "./Component/PatientList";

function App() {

  const [patients, setPatients] = useState([]);

  const fetchData = async () => {
    const res = await getPatients();
    setPatients(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div style={{padding: "20px"}}>
      <h1>🏥 Hospital System</h1>

      <PatientForm refresh={fetchData} />

      <PatientList patients={patients} refresh={fetchData} />
    </div>
  );
}

export default App;