import { useState } from "react";
import { addPatient } from "../api";

export default function PatientForm({ refresh }) {

  const [form, setForm] = useState({
    name: "",
    dob: "",
    healthIssue: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addPatient(form);
    refresh();
    setForm({ name: "", dob: "", healthIssue: "" });
  };

  return (
    <form onSubmit={handleSubmit} style={{marginBottom: "20px"}}>
      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({...form, name: e.target.value})}
      />

      <input
        type="date"
        value={form.dob}
        onChange={(e) => setForm({...form, dob: e.target.value})}
      />

      <input
        placeholder="Health Issue"
        value={form.healthIssue}
        onChange={(e) => setForm({...form, healthIssue: e.target.value})}
      />

      <button type="submit">Add Patient</button>
    </form>
  );
}