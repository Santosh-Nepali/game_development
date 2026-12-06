("use strict");
// Game state and display values.
const initialState = {
  coins: 850,
  bombs: 1,
  winch: 1,
  hook: 1,
  time: 90,
  paused: false,
};

const state = { ...initialState };
const element = (id) => document.getElementById(id);
let timerStarted = false;
let toastTimeout;
let dynamiteMode = false;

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
    bomb: 200,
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

// Checks dynamite inventory and allows the player to select an explosion location
element("use").addEventListener("click", () => {
  if (state.bombs <= 0) {
    showMessage("No dynamite available!");
    return;
  }

  dynamiteMode = true;
  showMessage("Click a location in the minefield!");
});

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
  dynamiteMode = false;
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

// Creates an explosion and destroys rocks and TNT within a 150px radius
function explode(x, y) {
  const explosionRadius = 150;
  const boardRect = board.getBoundingClientRect();

  // Create the visual explosion
  const explosion = document.createElement("div");

  Object.assign(explosion.style, {
    position: "absolute",
    left: `${x}px`,
    top: `${y}px`,
    width: `${explosionRadius * 2}px`,
    height: `${explosionRadius * 2}px`,
    border: "4px solid orange",
    borderRadius: "50%",
    backgroundColor: "rgba(255, 100, 0, 0.25)",
    transform: "translate(-50%, -50%)",
    pointerEvents: "none",
    zIndex: "1000",
  });

  board.appendChild(explosion);

  // Find rocks and TNT inside the explosion radius
  const objects = board.querySelectorAll(".mine.rock, .mine.tnt");
  let destroyed = 0;

  objects.forEach((object) => {
    const rect = object.getBoundingClientRect();

    const objectX = rect.left + rect.width / 2 - boardRect.left;
    const objectY = rect.top + rect.height / 2 - boardRect.top;

    const distance = Math.hypot(objectX - x, objectY - y);

    if (distance <= explosionRadius) {
      object.remove();
      destroyed++;
    }
  });

  // Remove the explosion visual after 500 milliseconds
  setTimeout(() => explosion.remove(), 500);

  showMessage(`${destroyed} objects destroyed!`);
}

// Handles dynamite placement and normal hook targeting.
board.addEventListener("click", function (event) {
  const boardRect = board.getBoundingClientRect();

  // Check whether the player is placing dynamite.
  if (dynamiteMode) {
    const x = event.clientX - boardRect.left;
    const y = event.clientY - boardRect.top;

    // confirming the click is inside the minefield.
    const insideMinefield =
      x >= boardRect.width * 0.05 &&
      x <= boardRect.width * 0.95 &&
      y >= boardRect.height * 0.38 &&
      y <= boardRect.height * 0.97;

    if (!insideMinefield) {
      showMessage("Choose a location in the minefield!");
      return;
    }

    dynamiteMode = false;
    state.bombs -= 1;
    render();

    explode(x, y);
    return;
  }

  // Keeping the existing hook targeting functionality.
  if (stateHook !== "idle") return;

  const mine = event.target.closest(".mine");
  if (!mine) return;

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

// Drawing rope and move hook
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

// Checking whether hook touches a mine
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
// ====================================
// mineral pop codes starting here (santosh)
//=====================================
// Implementing random minerals spawning in empty spaces.
const mineralImages = [
  { image: "/static/assets/images/small_gold.png", value: 25 },
  { image: "/static/assets/images/big_gold.png", value: 50 },
  { image: "/static/assets/images/small_diamond.png", value: 75 },
  { image: "/static/assets/images/big_diamond.png", value: 100 },
  { image: "/static/assets/images/stone.png", value: 0 },
  { image: "/static/assets/images/tnt.png", value: 0 },
];

function spawnMineral() {
  //const boardRect = board.getBoundingClientRect(); // calculating board size
  //current board dimensions
  const boardWidth = board.clientWidth;
  const boardHeight = board.clientHeight;

  const size = 40; // size of image mineral to disolay

  // Mineral spawing boudaries
  const minX = 0;
  const maxX = Math.max(0, boardWidth - size);
  const minY = Math.min(boardHeight * 0.6, boardHeight - size);
  const maxY = Math.max(0, boardHeight - size);

  //defining x axis and y axis values minimum 50 items
  const maxAttempts = 50;
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const x = minX + Math.random() * (maxX - minX);
    const y = minY + Math.random() * (maxY - minY);

    // Check whether another mineral is too close
    const overlapping = [...board.querySelectorAll(".mine")].some((mine) => {
      const left = parseFloat(mine.style.left);
      const top = parseFloat(mine.style.top);

      return Math.abs(left - x) < size && Math.abs(top - y) < size;
    });

    if (overlapping) continue;

    // Selecting random minerals from the list
    const selected =
      mineralImages[Math.floor(Math.random() * mineralImages.length)];

    // CREATING MINERAL IMAGE
    const mineral = document.createElement("img");

    mineral.src = selected.image;
    mineral.className = "mine mineral";
    mineral.dataset.value = selected.value;

    Object.assign(mineral.style, {
      position: "absolute",
      width: `${size}px`,
      height: `${size}px`,
      left: `${x}px`,
      top: `${y}px`,
      objectFit: "contain",
    });

    board.appendChild(mineral);
    return;
  }
}

// Initial minerals
for (let i = 0; i < 5; i++) {
  spawnMineral();
}

// Automatically add minerals every 2 seconds and stops when maximum is 30 miners
const MAX_MINERALS = 30;

const mineralInterval = setInterval(() => {
  // Stop if maximum minerals are reached
  if (board.querySelectorAll(".mine").length >= MAX_MINERALS) {
    clearInterval(mineralInterval);
    console.log("Maximum minerals reached. Spawning stopped!");
    return;
  }

  // Generate minerals only when game is not paused
  if (!state.paused) {
    spawnMineral();
  }
}, 2000);

// Keep existing minerals inside the board after resizing
window.addEventListener("resize", () => {
  const size = 40;

  const maxX = Math.max(0, board.clientWidth - size);
  const maxY = Math.max(0, board.clientHeight - size);

  const minY = Math.min(board.clientHeight * 0.43, maxY);

  board.querySelectorAll(".mine").forEach((mine) => {
    let x = parseFloat(mine.style.left);
    let y = parseFloat(mine.style.top);

    x = Math.max(0, Math.min(x, maxX));
    y = Math.max(minY, Math.min(y, maxY));

    mine.style.left = `${x}px`;
    mine.style.top = `${y}px`;
  });
});

// creating function when game ends
function stopMineralSpawning() {
  clearInterval(mineralInterval);

  // we should include score and store them in json file when stoppeds
}
// ====================================
// mineral pop codes ending here
//=====================================

//===============================
// Game over logics
//===============================
