import axios from "axios";

/**
 * Placeholder base URL — swap this for your real API once it's ready,
 * ideally by setting VITE_API_BASE_URL in a .env file instead of
 * editing this file directly:
 *
 *   VITE_API_BASE_URL=https://api.edubot.ai/v1
 */
const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api/v1";

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

// Attach the auth token to every request, if one exists.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("edubot_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Normalize error responses and handle expired sessions in one place.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;

    if (status === 401) {
      localStorage.removeItem("edubot_token");
      localStorage.removeItem("edubot_user");

      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }

    const message =
      error.response?.data?.message ||
      error.message ||
      "Something went wrong. Please try again.";

    return Promise.reject({ status, message, raw: error });
  }
);

export default api;
