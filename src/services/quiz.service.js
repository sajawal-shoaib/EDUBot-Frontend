import api from "../lib/axios";

/**
 * Quiz endpoints. Adjust paths once your backend is confirmed.
 */

export async function fetchQuizzes() {
  const { data } = await api.get("/quizzes");
  // Expected shape: [{ id, title, subject, difficulty, questions, bestScore, lastScore, lastAttemptAt, updatedAt }]
  return data;
}

export async function fetchQuiz(id) {
  const { data } = await api.get(`/quizzes/${id}`);
  return data;
}

export async function createQuiz(payload) {
  const { data } = await api.post("/quizzes", payload);
  return data;
}

export async function updateQuiz(id, payload) {
  const { data } = await api.put(`/quizzes/${id}`, payload);
  return data;
}

export async function deleteQuiz(id) {
  const { data } = await api.delete(`/quizzes/${id}`);
  return data;
}

/**
 * AI quiz generation — mirrors the "Generate with AI" pattern used for notes.
 * Returns a draft the user can review/edit in the builder before saving.
 */
export async function generateQuiz({ topic, difficulty = "medium", count = 5 }) {
  const { data } = await api.post("/quizzes/generate", { topic, difficulty, count });
  // Expected shape: { title, subject, difficulty, questions: [{ question, options, correctIndex }] }
  return data;
}

/**
 * Submit a completed attempt. Called best-effort after local scoring so the
 * result screen never blocks on the network (same pattern as note deletes).
 */
export async function submitQuizAttempt(quizId, answers) {
  const { data } = await api.post(`/quizzes/${quizId}/attempts`, { answers });
  // Expected shape: { score, correctCount, total, attemptedAt }
  return data;
}

export async function fetchQuizAttempts(quizId) {
  const { data } = await api.get(`/quizzes/${quizId}/attempts`);
  // Expected shape: [{ id, score, correctCount, total, attemptedAt }]
  return data;
}
