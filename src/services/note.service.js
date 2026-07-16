import api from "../lib/axios";

/**
 * Notes endpoints. Adjust paths once your backend is confirmed.
 */

export async function fetchNotes() {
  const { data } = await api.get("/notes");
  // Expected shape: [{ id, title, content, subject, updatedAt }]
  return data;
}

export async function fetchNote(id) {
  const { data } = await api.get(`/notes/${id}`);
  return data;
}

export async function createNote(payload) {
  const { data } = await api.post("/notes", payload);
  return data;
}

export async function updateNote(id, payload) {
  const { data } = await api.put(`/notes/${id}`, payload);
  return data;
}

export async function deleteNote(id) {
  const { data } = await api.delete(`/notes/${id}`);
  return data;
}

/**
 * AI note generation — "Generate Notes" feature from the landing page.
 * Returns a draft the user can review/edit before saving.
 */
export async function generateNote(topic) {
  const { data } = await api.post("/notes/generate", { topic });
  // Expected shape: { title, content, subject }
  return data;
}
