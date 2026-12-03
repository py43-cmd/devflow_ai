import axios from "axios";

export const TOKEN_KEY = "devflow_token";

// Local development falls back to the default Express port. In a deployed
// build, API calls go to the same origin under /api and Vercel proxies them to
// the Render service (see client/vercel.json). Same-origin requests skip the
// browser CORS preflight, so the app cannot be blocked by an allowlist typo.
const envUrl = (import.meta.env.VITE_API_URL || "").trim();
const isLocalhost =
  typeof window !== "undefined" &&
  /^(localhost|127\.0\.0\.1)$/.test(window.location.hostname);

const API_BASE_URL = isLocalhost
  ? envUrl || "http://localhost:5000/api"
  : "/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;
