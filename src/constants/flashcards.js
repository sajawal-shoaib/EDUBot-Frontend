/**
 * Shared flashcard constants — keeps blank card/deck shapes consistent
 * across the builder, card, and viewer.
 */
export function blankFlashcard(id) {
  return { id, front: "", back: "" };
}

export function blankDeck() {
  return { title: "", subject: "", cards: [] };
}

/** Mastery percentage, used on deck cards. */
export function getMasteryColor(percentage) {
  if (percentage >= 80) return "emerald";
  if (percentage >= 50) return "orange";
  return "red";
}
