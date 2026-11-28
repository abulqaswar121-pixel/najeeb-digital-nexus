export const COLORS = ["cyan", "violet", "green", "gold"];
export const ROUND_SECONDS = 30;
export function nextScore(score, correct) {
  return correct ? score + 10 : Math.max(0, score - 5);
}
export function bestScore(saved, score) {
  return Math.max(Number.isFinite(saved) ? saved : 0, score);
}
