import api from "../lib/axios";

/**
 * Flashcard deck endpoints. Adjust paths once your backend is confirmed.
 */

export async function fetchDecks() {
  const { data } = await api.get("/flashcards/decks");
  // Expected shape: [{ id, title, subject, cards, updatedAt }]
  return data;
}

export async function fetchDeck(id) {
  const { data } = await api.get(`/flashcards/decks/${id}`);
  return data;
}

export async function createDeck(payload) {
  const { data } = await api.post("/flashcards/decks", payload);
  return data;
}

export async function updateDeck(id, payload) {
  const { data } = await api.put(`/flashcards/decks/${id}`, payload);
  return data;
}

export async function deleteDeck(id) {
  const { data } = await api.delete(`/flashcards/decks/${id}`);
  return data;
}

/**
 * AI deck generation — same "review before saving" pattern as notes/quizzes.
 */
export async function generateDeck({ topic, count = 10 }) {
  const { data } = await api.post("/flashcards/decks/generate", { topic, count });
  // Expected shape: { title, subject, cards: [{ front, back }] }
  return data;
}

/**
 * Records a study-session result so mastery can be tracked over time.
 * knownIds / unknownIds are arrays of card ids from that session.
 */
export async function recordDeckSession(deckId, { knownIds, unknownIds }) {
  const { data } = await api.post(`/flashcards/decks/${deckId}/sessions`, {
    knownIds,
    unknownIds,
  });
  return data;
}
