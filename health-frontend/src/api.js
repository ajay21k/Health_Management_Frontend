import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api"
});

export const getPatients = () => API.get("/patient");
export const addPatient = (data) => API.post("/patient", data);
export const assignDoctor = (id) => API.put(`/assign/${id}`);