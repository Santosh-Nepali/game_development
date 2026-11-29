("use strict");
// Game state and display values.
const initialState = {
  coins: 850,
  bombs: 3,
  winch: 1,
  hook: 1,
  time: 80,
  paused: false,
};

const state = { ...initialState };
const element = (id) => document.getElementById(id);
let timerStarted = false;
let toastTimeout;

function render() {
  element("coins").textContent = state.coins;
  element("bombs").textContent = `x${state.bombs}`;
  element("winch-price").textContent = 600 * state.winch;
  element("hook-price").textContent = 400 * state.hook;

  const minutes = String(Math.floor(state.time / 60)).padStart(2, "0");
  const seconds = String(state.time % 60).padStart(2, "0");
  element("time").textContent = `${minutes}:${seconds}`;
}

function showMessage(text) {
  const toast = element("toast");
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 2200);
}

// Shop and inventory controls.
function buy(item) {
  const prices = {
    bomb: 300,
    winch: 600 * state.winch,
    hook: 400 * state.hook,
  };
  const cost = prices[item];

  if (state.coins < cost) {
    showMessage("Not enough coins");
    return;
  }

  state.coins -= cost;
  if (item === "bomb") {
    state.bombs += 1;
  } else {
    state[item] += 1;
  }

  render();
  showMessage(
    item === "bomb" ? "Dynamite purchased" : `${item.toUpperCase()} upgraded`,
  );
}

document.querySelectorAll("[data-buy]").forEach((button) => {
  button.addEventListener("click", () => buy(button.dataset.buy));
});
element("use").addEventListener("click", () =>
  showMessage("No targets in the mine yet"),
);

// Pause, settings and restart.
function openMenu(id) {
  state.paused = true;
  element(id).showModal();
}

function closeMenu(id) {
  element(id).close();
  state.paused = false;
}

element("pause").addEventListener("click", () => openMenu("pause-menu"));
element("settings").addEventListener("click", () => openMenu("settings-menu"));
element("resume").addEventListener("click", () => closeMenu("pause-menu"));
element("close-settings").addEventListener("click", () =>
  closeMenu("settings-menu"),
);

document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.addEventListener("close", () => {
    state.paused = false;
  });
});

element("restart").addEventListener("click", () => {
  Object.assign(state, initialState);
  timerStarted = false;
  render();
  closeMenu("pause-menu");
});

document.addEventListener("keydown", (event) => {
  if (event.code !== "Space" || event.target !== document.body) return;
  event.preventDefault();

  if (element("pause-menu").open) {
    closeMenu("pause-menu");
  } else if (!element("settings-menu").open) {
    openMenu("pause-menu");
  }
});

// Timer is started explicitly when the gameplay logic is connected.
window.miniminer = {
  state,
  render,
  startTimer() {
    timerStarted = true;
  },
  stopTimer() {
    timerStarted = false;
  },
};

setInterval(() => {
  if (!timerStarted || state.paused || state.time <= 0) return;
  state.time -= 1;
  render();
  if (state.time === 0) showMessage("Time is up!");
}, 1000);

render();

// This example allows the player to click a mine to aim and press Key C to launch the rope.

const board = document.querySelector("#gameBoard");
const rope = document.querySelector("#rope");
const hook = document.querySelector("#hook");
const anchor = document.querySelector("#hookAnchor");
const scoreDisplay = document.querySelector("#score");

let ropeLength = 0;
let maxLength = 700;
let speed = 8;

let angle = 0;
let stateHook = "idle";

let targetMine = null;
let score = 0;

let startX = 0;
let startY = 0;

let endX = 0;
let endY = 0;

// Calculate hook starting position
function getStartPosition() {
  const boardRect = board.getBoundingClientRect();
  const anchorRect = anchor.getBoundingClientRect();

  startX = anchorRect.left + anchorRect.width / 2 - boardRect.left;
  startY = anchorRect.top - boardRect.top;
}

// Click a mine to aim
board.addEventListener("click", function (event) {
  if (stateHook !== "idle") return;

  const mine = event.target.closest(".mine");

  if (!mine) return;

  const boardRect = board.getBoundingClientRect();
  const mineRect = mine.getBoundingClientRect();

  getStartPosition();

  const mineX = mineRect.left + mineRect.width / 2 - boardRect.left;
  const mineY = mineRect.top + mineRect.height / 2 - boardRect.top;

  angle = Math.atan2(mineY - startY, mineX - startX);
});

// Launch rope using Spacebar
document.addEventListener("keydown", function (event) {
  if (event.code === "KeyC" && stateHook === "idle") {
    event.preventDefault();

    getStartPosition();

    stateHook = "extending";
    targetMine = null;
    ropeLength = 0;
  }
});

// Draw rope and move hook
function drawRope() {
  const dx = Math.cos(angle) * ropeLength;
  const dy = Math.sin(angle) * ropeLength;

  endX = startX + dx;
  endY = startY + dy;

  rope.style.width = `${ropeLength}px`;
  rope.style.transform = `rotate(${angle}rad)`;

  hook.style.left = `${dx}px`;
  hook.style.top = `${dy}px`;
}

// Check whether hook touches a mine
function checkCollision() {
  const hookX = endX;
  const hookY = endY;

  const mines = document.querySelectorAll(".mine");

  for (const mine of mines) {
    const mineRect = mine.getBoundingClientRect();
    const boardRect = board.getBoundingClientRect();

    const left = mineRect.left - boardRect.left;
    const right = mineRect.right - boardRect.left;
    const top = mineRect.top - boardRect.top;
    const bottom = mineRect.bottom - boardRect.top;

    if (hookX >= left && hookX <= right && hookY >= top && hookY <= bottom) {
      targetMine = mine;
      stateHook = "retracting";
      return;
    }
  }
}

// Main animation
function animateRope() {
  if (stateHook === "extending") {
    ropeLength += speed;

    drawRope();

    checkCollision();

    if (ropeLength >= maxLength) {
      stateHook = "retracting";
    }
  } else if (stateHook === "retracting") {
    ropeLength -= speed;
    if (ropeLength < 0) {
      ropeLength = 0;
    }
    drawRope();

    if (targetMine) {
      // Move the captured mine with the hook
      targetMine.style.left = `${endX - targetMine.offsetWidth / 2}px`;
      targetMine.style.top = `${endY - targetMine.offsetHeight / 2}px`;
    }

    if (ropeLength <= 0) {
      ropeLength = 0;

      if (targetMine) {
        score += Number(targetMine.dataset.value);

        scoreDisplay.textContent = score;

        targetMine.remove();

        targetMine = null;
      }

      stateHook = "idle";
    }
  }

  requestAnimationFrame(animateRope);
}

animateRope();
