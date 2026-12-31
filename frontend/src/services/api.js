import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  timeout: 30000,
  // Required for the HTTP-only admin session cookie.
  withCredentials: true,
});

export default api;
