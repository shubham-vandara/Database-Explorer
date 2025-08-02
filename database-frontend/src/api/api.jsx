import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api/explorer", // Change this to match your backend
});

export default api;
