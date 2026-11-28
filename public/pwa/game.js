import { COLORS, ROUND_SECONDS, nextScore, bestScore } from "./game-engine.js";
const get = (id) => document.getElementById(id);
const scoreLabel = get("score"),
  bestLabel = get("best"),
  clock = get("clock"),
  target = get("target"),
  feedback = get("feedback");
let score = 0,
  best = 0,
  seconds = ROUND_SECONDS,
  playing = false,
  answer = "",
  timer;
try {
  best = Number(localStorage.getItem("ndh-agency-color-best")) || 0;
} catch {
  /* Storage may be blocked. */
}
bestLabel.textContent = best;
function shuffle() {
  return [...COLORS].sort(() => Math.random() - 0.5);
}
function round() {
  answer = COLORS[Math.floor(Math.random() * COLORS.length)];
  target.className = "target color-" + answer;
  target.setAttribute("aria-label", answer + " target");
  get("choices").replaceChildren(
    ...shuffle().map((color) => {
      const button = document.createElement("button");
      button.className = "swatch color-" + color;
      button.setAttribute("aria-label", "Match " + color);
      button.disabled = !playing;
      button.onclick = () => {
        if (!playing) return;
        const correct = color === answer;
        score = nextScore(score, correct);
        scoreLabel.textContent = score;
        best = bestScore(best, score);
        bestLabel.textContent = best;
        try {
          localStorage.setItem("ndh-agency-color-best", String(best));
        } catch {
          /* Still playable without storage. */
        }
        feedback.textContent = correct ? "Nice match! +10" : "Try the next color −5";
        round();
      };
      return button;
    }),
  );
}
get("start").onclick = () => {
  clearInterval(timer);
  playing = true;
  score = 0;
  seconds = ROUND_SECONDS;
  scoreLabel.textContent = score;
  clock.textContent = seconds;
  feedback.textContent = "Match the big color below.";
  get("start").textContent = "Start again";
  round();
  timer = setInterval(() => {
    seconds -= 1;
    clock.textContent = seconds;
    if (seconds <= 0) {
      clearInterval(timer);
      playing = false;
      round();
      feedback.textContent = "Time’s up! Your score: " + score;
    }
  }, 1000);
};
function connection() {
  get("back").hidden = !navigator.onLine;
  get("connection").textContent = navigator.onLine
    ? "You’re online"
    : "You’re offline • Showing saved data";
}
get("back").onclick = () => {
  if (window.parent !== window)
    window.parent.postMessage({ type: "ndh-game-back" }, window.location.origin);
  else window.location.assign("/");
};
window.addEventListener("online", connection);
window.addEventListener("offline", connection);
connection();
round();
