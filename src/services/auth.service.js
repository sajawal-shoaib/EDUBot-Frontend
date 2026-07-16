import api from "../lib/axios";

/**
 * Auth endpoints. Adjust paths once your backend is confirmed —
 * these follow a conventional REST shape as a starting point.
 */

export async function loginRequest({ email, password }) {
  const { data } = await api.post("/auth/login", { email, password });
  // Expected shape: { token: string, user: {...} }
  return data;
}

export async function registerRequest({ name, email, password }) {
  const { data } = await api.post("/auth/register", { name, email, password });
  return data;
}

export async function logoutRequest() {
  const { data } = await api.post("/auth/logout");
  return data;
}

export async function fetchCurrentUser() {
  const { data } = await api.get("/auth/me");
  // Expected shape: user object
  return data;
}

export async function requestPasswordReset(email) {
  const { data } = await api.post("/auth/forgot-password", { email });
  return data;
}

export async function updatePassword({ currentPassword, newPassword }) {
  const { data } = await api.put("/auth/password", {
    currentPassword,
    newPassword,
  });
  return data;
}

export async function deleteAccount() {
  const { data } = await api.delete("/auth/account");
  return data;
}
