import api from "../lib/axios";

/**
 * Study planner endpoints. Adjust paths once your backend is confirmed.
 */

export async function fetchPlannerTasks() {
  const { data } = await api.get("/planner/tasks");
  // Expected shape: [{ id, title, subject, dueDate, priority, isDone }]
  return data;
}

export async function createPlannerTask(payload) {
  const { data } = await api.post("/planner/tasks", payload);
  return data;
}

export async function updatePlannerTask(id, payload) {
  const { data } = await api.put(`/planner/tasks/${id}`, payload);
  return data;
}

export async function togglePlannerTask(id, isDone) {
  const { data } = await api.patch(`/planner/tasks/${id}`, { isDone });
  return data;
}

export async function deletePlannerTask(id) {
  const { data } = await api.delete(`/planner/tasks/${id}`);
  return data;
}
