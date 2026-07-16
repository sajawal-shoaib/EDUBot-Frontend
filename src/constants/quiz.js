/**
 * Shared quiz constants — keeps difficulty labels/colors and the blank
 * question/option shapes consistent across the builder, card, and player.
 */
export const DIFFICULTIES = [
  { value: "easy", label: "Easy", color: "emerald" },
  { value: "medium", label: "Medium", color: "orange" },
  { value: "hard", label: "Hard", color: "red" },
];

export function getDifficultyMeta(value) {
  return DIFFICULTIES.find((d) => d.value === value) || DIFFICULTIES[1];
}

/** Score badge color, used on quiz cards and the result screen. */
export function getScoreColor(score) {
  if (score >= 80) return "emerald";
  if (score >= 50) return "orange";
  return "red";
}

export function blankOption() {
  return "";
}

export function blankQuestion(id) {
  return {
    id,
    question: "",
    options: ["", "", "", ""],
    correctIndex: 0,
  };
}
