"use strict";

// ==================================================
// 1. GAME STATE
// ==================================================

const initialState = {
  coins: 850,
  bombs: 3,
  winch: 1,
  hook: 1,
  time: 80,
  score: 1250,
  paused: false,
};

const state = { ...initialState };

const element = (id) => document.getElementById(id);

let timerStarted = false;
let toastTimeout;

// ==================================================
// 2. HTML ELEMENTS
// ==================================================

const board = document.querySelector("#gameBoard");
const rope = document.querySelector("#rope");
const hook = document.querySelector("#hook");
const anchor = document.querySelector("#hookAnchor");

const scoreDisplay = element("score");

// Check that important HTML elements exist
if (!board || !rope || !hook || !anchor) {
  throw new Error(
    "Game elements are missing. Check gameBoard, rope, hook and hookAnchor IDs.",
  );
}

// ==================================================
// 3. RENDER GAME INFORMATION
// ==================================================

function render() {
  element("coins").textContent = state.coins;
  element("bombs").textContent = `x${state.bombs}`;

  element("winch-price").textContent = 600 * state.winch;
  element("hook-price").textContent = 400 * state.hook;

  element("score").textContent = state.score;

  const minutes = String(Math.floor(state.time / 60)).padStart(2, "0");

  const seconds = String(state.time % 60).padStart(2, "0");

  element("time").textContent = `${minutes}:${seconds}`;
}

// ==================================================
// 4. DISPLAY MESSAGES
// ==================================================

function showMessage(message) {
  const toast = element("toast");

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimeout);

  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

// ==================================================
// 5. SHOP SYSTEM
// ==================================================

function buy(item) {
  const prices = {
    bomb: 300,
    winch: 600 * state.winch,
    hook: 400 * state.hook,
  };

  const cost = prices[item];

  if (cost === undefined) {
    return;
  }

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

// Connect shop buttons
document.querySelectorAll("[data-buy]").forEach((button) => {
  button.addEventListener("click", () => {
    buy(button.dataset.buy);
  });
});

// ==================================================
// 6. DYNAMITE INVENTORY
// ==================================================

element("use").addEventListener("click", () => {
  if (state.bombs <= 0) {
    showMessage("No dynamite available");
    return;
  }

  // Dynamite functionality can be added here.
  showMessage("No targets in the mine yet");
});

// ==================================================
// 7. PAUSE AND SETTINGS MENUS
// ==================================================

function openMenu(id) {
  if (state.paused) return;

  state.paused = true;
  element(id).showModal();
}

function closeMenu(id) {
  element(id).close();
  state.paused = false;
}

element("pause").addEventListener("click", () => {
  openMenu("pause-menu");
});

element("settings").addEventListener("click", () => {
  openMenu("settings-menu");
});

element("resume").addEventListener("click", () => {
  closeMenu("pause-menu");
});

element("close-settings").addEventListener("click", () => {
  closeMenu("settings-menu");
});

// Keep game state correct when a dialog closes
document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.addEventListener("close", () => {
    state.paused = false;
  });
});

// Spacebar opens or closes the pause menu
document.addEventListener("keydown", (event) => {
  if (event.code !== "Space") return;

  // Do not interfere with typing or other controls
  if (
    event.target instanceof HTMLInputElement ||
    event.target instanceof HTMLTextAreaElement ||
    event.target instanceof HTMLButtonElement
  ) {
    return;
  }

  event.preventDefault();

  if (element("pause-menu").open) {
    closeMenu("pause-menu");
  } else if (!element("settings-menu").open) {
    openMenu("pause-menu");
  }
});

// ==================================================
// 8. RESTART GAME
// ==================================================

element("restart").addEventListener("click", () => {
  // Reload the page to restore collected mines too.
  window.location.reload();
});

// ==================================================
// 9. GAME TIMER
// ==================================================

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
  if (!timerStarted || state.paused || state.time <= 0) {
    return;
  }

  state.time -= 1;

  render();

  if (state.time === 0) {
    timerStarted = false;
    showMessage("Time is up!");
  }
}, 1000);

// ==================================================
// 10. ROPE GAME VARIABLES
// ==================================================

let ropeLength = 0;
const maxLength = 700;
const ropeSpeed = 8;

let angle = 0;

let stateHook = "idle";
// Possible states: idle, extending, retracting

let targetMine = null;

let startX = 0;
let startY = 0;

let endX = 0;
let endY = 0;

// ==================================================
// 11. CALCULATE ROPE START POSITION
// ==================================================

function getStartPosition() {
  const boardRect = board.getBoundingClientRect();
  const anchorRect = anchor.getBoundingClientRect();

  // Convert screen coordinates to board coordinates
  startX = anchorRect.left - boardRect.left;
  startY = anchorRect.top - boardRect.top;
}

// ==================================================
// 12. SELECT A MINE BY CLICKING
// ==================================================

board.addEventListener("click", (event) => {
  if (stateHook !== "idle" || state.paused) {
    return;
  }

  // Only select actual collectible mines
  const mine = event.target.closest(".mine[data-value]");

  if (!mine || !board.contains(mine)) {
    return;
  }

  const boardRect = board.getBoundingClientRect();
  const mineRect = mine.getBoundingClientRect();

  getStartPosition();

  // Mine centre relative to game board
  const mineX = mineRect.left + mineRect.width / 2 - boardRect.left;

  const mineY = mineRect.top + mineRect.height / 2 - boardRect.top;

  // Calculate direction using trigonometry
  angle = Math.atan2(mineY - startY, mineX - startX);

  showMessage("Target selected. Press C to launch!");
});

// ==================================================
// 13. LAUNCH ROPE USING C KEY
// ==================================================

document.addEventListener("keydown", (event) => {
  if (event.code !== "KeyC") return;

  if (stateHook !== "idle" || state.paused) {
    return;
  }

  // Do not launch if the game has ended
  if (state.time <= 0) {
    return;
  }

  event.preventDefault();

  getStartPosition();

  ropeLength = 0;
  targetMine = null;

  stateHook = "extending";
});

// ==================================================
// 14. DRAW ROPE AND MOVE HOOK
// ==================================================

function drawRope() {
  const dx = Math.cos(angle) * ropeLength;
  const dy = Math.sin(angle) * ropeLength;

  endX = startX + dx;
  endY = startY + dy;

  // Draw rope
  rope.style.width = `${ropeLength}px`;
  rope.style.transform = `rotate(${angle}rad)`;

  // Move hook
  hook.style.left = `${dx}px`;
  hook.style.top = `${dy}px`;
}

// ==================================================
// 15. CHECK COLLISION WITH MINES
// ==================================================

function checkCollision() {
  const mines = document.querySelectorAll(".mine[data-value]");

  const boardRect = board.getBoundingClientRect();

  const collisionRadius = 20;

  for (const mine of mines) {
    const mineRect = mine.getBoundingClientRect();

    // Mine coordinates relative to game board
    const left = mineRect.left - boardRect.left;
    const right = mineRect.right - boardRect.left;

    const top = mineRect.top - boardRect.top;
    const bottom = mineRect.bottom - boardRect.top;

    // Check whether hook touches the mine
    const collision =
      endX + collisionRadius >= left &&
      endX - collisionRadius <= right &&
      endY + collisionRadius >= top &&
      endY - collisionRadius <= bottom;

    if (collision) {
      targetMine = mine;
      stateHook = "retracting";

      return;
    }
  }
}

// ==================================================
// 16. MOVE COLLECTED MINE WITH THE HOOK
// ==================================================

function moveMineWithHook() {
  if (!targetMine) return;

  targetMine.style.left = `${endX - targetMine.offsetWidth / 2}px`;

  targetMine.style.top = `${endY - targetMine.offsetHeight / 2}px`;
}

// ==================================================
// 17. FINISH RETRACTION AND COLLECT MINE
// ==================================================

function finishRetraction() {
  if (targetMine) {
    const mineValue = Number(targetMine.dataset.value);

    state.score += mineValue;

    // Add collected value to coins too, if that is
    // how your game economy is designed.
    state.coins += mineValue;

    targetMine.remove();

    targetMine = null;

    render();

    showMessage(`Collected mine: ${mineValue}`);
  }

  ropeLength = 0;
  stateHook = "idle";

  drawRope();
}

// ==================================================
// 18. MAIN ROPE ANIMATION
// ==================================================

function animateRope() {
  // Do not move the rope while game is paused
  if (!state.paused && state.time > 0) {
    // ----------------------------------------------
    // EXTENDING
    // ----------------------------------------------

    if (stateHook === "extending") {
      ropeLength += ropeSpeed;

      drawRope();

      checkCollision();

      // Stop extending at maximum length
      if (ropeLength >= maxLength) {
        stateHook = "retracting";
      }
    }

    // ----------------------------------------------
    // RETRACTING
    // ----------------------------------------------
    else if (stateHook === "retracting") {
      ropeLength = Math.max(0, ropeLength - ropeSpeed);

      drawRope();

      // Captured mine follows the hook
      moveMineWithHook();

      // Hook has returned to the starting point
      if (ropeLength <= 0) {
        finishRetraction();
      }
    }
  }

  // Continue animation
  requestAnimationFrame(animateRope);
}

// ==================================================
// 19. INITIALIZE GAME
// ==================================================

render();

getStartPosition();

drawRope();

animateRope();
