"use strict";

// Display the final results.
const params = new URLSearchParams(window.location.search);

for (const name of ["level", "score", "target", "coins"]) {
  const value = Number(params.get(name));

  document.getElementById(name).textContent =
    Number.isFinite(value) && value >= 0
      ? Math.floor(value).toLocaleString("en-US")
      : "0";
}

// Start a new game after ten seconds.
const replayButton = document.getElementById("play-again");
const timerDisplay = document.getElementById("replay-timer");
const deadline = Date.now() + 10_000;

function updateCountdown() {
  const seconds = Math.max(
    0,
    Math.ceil((deadline - Date.now()) / 1000)
  );

  timerDisplay.textContent = seconds;
  replayButton.setAttribute(
    "aria-label",
    `Play again automatically in ${seconds} seconds`
  );

  if (seconds === 0) {
    clearInterval(countdown);
    window.location.assign(replayButton.href);
  }
}

const countdown = setInterval(updateCountdown, 200);
updateCountdown();

document.querySelectorAll(".actions a").forEach((link) => {
  link.addEventListener("click", () => clearInterval(countdown));
});

window.addEventListener("pagehide", () => clearInterval(countdown));