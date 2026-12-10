("use strict");
// Game state and display values.
const initialState = {
  coins: 0,
  winch: 1,
  hook: 1,
  time: 120,
  paused: false,
};

const state = { ...initialState };
const element = (id) => document.getElementById(id);
let timerStarted = false;
let toastTimeout;

//game-ending settings (santosh)
const currentLevel = 1;
const targetScore = 700;
let gameEnded = false;
let animationFrameId = null;

function render() {
  element("coins").textContent = state.coins;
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
    winch: 600 * state.winch,
    hook: 400 * state.hook,
  };
  const cost = prices[item];

  if (state.coins < cost) {
    showMessage("Not enough coins");
    return;
  }

  state.coins -= cost;
  state[item] += 1;

  render();
  showMessage(`${item.toUpperCase()} upgraded`);
}

document.querySelectorAll("[data-buy]").forEach((button) => {
  button.addEventListener("click", () => buy(button.dataset.buy));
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
  /* Object.assign(state, initialState);
  timerStarted = false;
  closeMenu("pause-menu"); */

  window.location.reload(); // find a better way to restart the game without reloading the page by Alireza
});

document.addEventListener("keydown", (event) => {
  if (event.code !== "Escape" || event.target !== document.body) return; // change the button to escape key for be more user friendly by Alireza
  event.preventDefault();

  if (element("pause-menu").open) {
    closeMenu("pause-menu");
  } else if (!element("settings-menu").open) {
    openMenu("pause-menu");
  }
});

// Stop rotating when the arrow key is released
document.addEventListener("keyup", function (event) {
  if (event.code === "ArrowLeft") {
    rotatingLeft = false;
  }

  if (event.code === "ArrowRight") {
    rotatingRight = false;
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
  if (gameEnded || !timerStarted || state.paused || state.time <= 0) {
    return;
  }

  state.time -= 1;
  render();
  if (state.time === 0) {
    showMessage("Time is up!");
    endGame("time"); // function endGame is initiated when time is up(santosh Part)
  }
}, 1000);

render();

// This example allows the player to click a mine to aim and press Key C to launch the rope.

const board = document.querySelector("#gameBoard");
const rope = document.querySelector("#rope");
const hook = document.querySelector("#hook");
const anchor = document.querySelector("#hookAnchor");
const scoreDisplay = document.querySelector("#score");

let ropeLength = 0;
let maxLength = 900;
// Alireza: hook movement uses pixels per second.
const launchSpeed = 350;
const returnSpeed = 400;

let lastFrameTime = performance.now();
let targetReached = false;

let angle = Math.PI / 2; // connecting the hook angle same as the rope angle by Alireza
let stateHook = "idle";

const rotationSpeed = 0.95; // Adjust this value to control the rotation speed of the hook by Alireza
let rotatingLeft = false;
let rotatingRight = false;

let targetMine = null;
let score = 0;
scoreDisplay.textContent = score;

// Saves the player's current score and coin balance to their account in the database
async function savePlayerProgress() {
  try {
    // Send the score and coins to the Flask backend
    const response = await fetch("/api/save-score", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      // Convert the player's progress into JSON
      body: JSON.stringify({
        score: score,
        coins: state.coins,
      }),
    });

    // Read the response from the backend
    const data = await response.json();

    // Check whether the save request was successful
    if (!response.ok) {
      console.error("Save failed:", data.message);
    }
  } catch (error) {
    // Handle network errors or other problems with the request
    console.error("Error saving progress:", error);
  }
}

let startX = 0;
let startY = 0;

let endX = 0;
let endY = 0;

// Calculate hook starting position
//function getStartPosition() {
//  const boardRect = board.getBoundingClientRect();
// const anchorRect = anchor.getBoundingClientRect();

// startX = anchorRect.left + anchorRect.width / 2 - boardRect.left;
// startY = anchorRect.top - boardRect.top;
//}

// Alireza: connect the hook to the winch cable.
function getStartPosition() {
  const boardRect = board.getBoundingClientRect();
  const cableRect = document.querySelector(".cable").getBoundingClientRect();

  startX = cableRect.left + cableRect.width / 2 - boardRect.left;
  startY = cableRect.bottom - boardRect.top;
}

// Handles normal hook targeting.
board.addEventListener("click", function (event) {
  const boardRect = board.getBoundingClientRect();

  // Keeping the existing hook targeting functionality.
  if (gameEnded || state.paused || stateHook !== "idle") return;

  const mine = event.target.closest(".mine");
  if (!mine) return;

  const mineRect = mine.getBoundingClientRect();

  getStartPosition();

  const mineX = mineRect.left + mineRect.width / 2 - boardRect.left;
  const mineY = mineRect.top + mineRect.height / 2 - boardRect.top;

  if (mineY <= startY) return;

  angle = Math.atan2(mineY - startY, mineX - startX);
});

// Handle keyboard controls for hook rotation and launching
document.addEventListener("keydown", function (event) {
  if (gameEnded || state.paused || stateHook !== "idle") return;

  if (event.code === "ArrowLeft") {
    event.preventDefault();
    rotatingLeft = true;
  }

  if (event.code === "ArrowRight") {
    event.preventDefault();
    rotatingRight = true;
  }

  if (event.code === "Space") {
    // change the button to space key for be more user friendly by Alireza
    event.preventDefault();

    getStartPosition();

    stateHook = "extending";
    targetMine = null;
    ropeLength = 0;
  }
});
// Drawing rope and move hook
//function drawRope() {
// const dx = Math.cos(angle) * ropeLength;
// const dy = Math.sin(angle) * ropeLength;

//endX = startX + dx;
// endY = startY + dy;

// rope.style.left = `${startX}px`;
// rope.style.top = `${startY}px`;
//rope.style.width = `${ropeLength}px`;
// rope.style.transform = `rotate(${angle}rad)`;

//hook.style.left = `${endX}px`;
// hook.style.top = `${endY}px`;
//}

// Alireza: rotate the hook around its connection to the rope.
function drawRope() {
  endX = startX + Math.cos(angle) * ropeLength;
  endY = startY + Math.sin(angle) * ropeLength;

  rope.style.left = `${startX}px`;
  rope.style.top = `${startY}px`;
  rope.style.width = `${ropeLength}px`;
  rope.style.transform = `rotate(${angle}rad)`;

  hook.style.left = `${endX}px`;
  hook.style.top = `${endY}px`;

  // The original hook image points downward.
  const hookRotation = angle - Math.PI / 2;

  hook.style.transform = `translateX(-50%) rotate(${hookRotation}rad)`;
} // Alireza: rotate the hook around its connection to the rope.

// Gökhan: Remove TNT and nearby minerals when an explosion happens.
function explodeTNT(tnt) {
  // Gökhan: Get the position and dimensions of the TNT.
  const tntRect = tnt.getBoundingClientRect();

  // Gökhan: Calculate the centre point of the TNT.
  const centerX = tntRect.left + tntRect.width / 2;
  const centerY = tntRect.top + tntRect.height / 2;

  // Gökhan: Create the visual explosion at the TNT position.
  const explosion = document.createElement("div");
  explosion.classList.add("explosion");

  explosion.style.left = `${centerX - board.getBoundingClientRect().left}px`;
  explosion.style.top = `${centerY - board.getBoundingClientRect().top}px`;

  board.appendChild(explosion);
  // Gökhan: Remove TNT immediately when the explosion starts.
  tnt.remove();

  // Gökhan: Set the explosion radius in pixels.
  const explosionRadius = 130;

  // Gökhan: Remove nearby minerals after the animation finishes.
  explosion.addEventListener("animationend", () => {
    const mines = board.querySelectorAll(".mine");

    for (const mine of mines) {
      const mineRect = mine.getBoundingClientRect();

      const mineX = mineRect.left + mineRect.width / 2;
      const mineY = mineRect.top + mineRect.height / 2;

      const distance = Math.hypot(mineX - centerX, mineY - centerY);

      if (distance <= explosionRadius) {
        mine.remove();
      }
    }

    explosion.remove();
  });
}

// Check whether the hook touches a mineral or TNT.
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
      //Gökhan:  Check if the hook has touched TNT.
      if (mine.dataset.type === "tnt") {
        explodeTNT(mine);
        targetMine = null;
        stateHook = "retracting";
        return;
      }

      // Handle normal mineral collection.
      targetMine = mine;
      stateHook = "retracting";
      return;
    }
  }
}

// Calculate distance to the game board boundary
function getBoundaryDistance() {
  const dx = Math.cos(angle);
  const dy = Math.sin(angle);

  const boardWidth = board.clientWidth;
  const boardHeight = board.clientHeight;

  let distanceX = Infinity;
  let distanceY = Infinity;

  if (dx > 0) {
    distanceX = (boardWidth - startX) / dx;
  } else if (dx < 0) {
    distanceX = -startX / dx;
  }

  if (dy > 0) {
    distanceY = (boardHeight - startY) / dy;
  } else if (dy < 0) {
    distanceY = -startY / dy;
  }

  return Math.min(distanceX, distanceY);
}

// Main animation
function animateRope(timestamp = performance.now()) {
  // timestamp is used to make the rotation speed consistent across different frame rates by Alireza
  if (gameEnded) return; //Santosh part

  const deltaTime = Math.min(
    Math.max((timestamp - lastFrameTime) / 1000, 0),
    0.05,
  );

  lastFrameTime = timestamp;

  if (state.paused) {
    animationFrameId = requestAnimationFrame(animateRope);
    return;
  } // added this to pause the game when the game is paused by Alireza

  if (stateHook === "idle" && !state.paused) {
    if (rotatingLeft) {
      angle = Math.min(angle + rotationSpeed * deltaTime, Math.PI); // deltaTime is used to make the rotation speed consistent across different frame rates by Alireza
    }

    if (rotatingRight) {
      angle = Math.max(angle - rotationSpeed * deltaTime, 0); // deltaTime is used to make the rotation speed consistent across different frame rates by Alireza
    }

    getStartPosition();
    drawRope();
  }

  if (stateHook === "extending") {
    const boundaryDistance = getBoundaryDistance();

    ropeLength = Math.min(
      ropeLength + launchSpeed * deltaTime,
      boundaryDistance,
    ); //change the speed of hook launching by Alireza

    drawRope();

    checkCollision();

    if (ropeLength >= boundaryDistance) {
      stateHook = "retracting";
    }
  } else if (stateHook === "retracting") {
    const weight = targetMine // connecting the weight of the hook to the weight of the mine for slow down hook speed when hook is carrying heavy minerals by Alireza
      ? Math.max(1, Number(targetMine.dataset.weight) || 1)
      : 1;

    ropeLength -= (returnSpeed / weight) * deltaTime;
    if (ropeLength < 0) {
      ropeLength = 0;
    }
    drawRope();

// Alireza: move the target mine with the hook after the hook is extended when it is being carried.
    if (targetMine) {
     const gripDistance = hook.offsetHeight * 0.75;

      const itemX = endX + Math.cos(angle) * gripDistance;
      const itemY = endY + Math.sin(angle) * gripDistance;

     targetMine.style.left =
        `${itemX - targetMine.offsetWidth / 2}px`;

      targetMine.style.top =
       `${itemY - targetMine.offsetHeight / 2}px`;
    }

    if (ropeLength <= 0) {
      ropeLength = 0;

      if (targetMine) {
        score += Number(targetMine.dataset.value);
        scoreDisplay.textContent = score;

        state.coins += Number(targetMine.dataset.value);
        render();
        savePlayerProgress();

        targetMine.remove();

        targetMine = null;

        //Checking whether target score is reached (by santosh)
        if (score >= targetScore && !targetReached) {
          targetReached = true;
          showMessage("Target reached! Keep mining for a high score!");
        } // change this message to "Target reached! Keep mining for a high score!" by Alireza
      }

      stateHook = "idle";
    }
  }

  if (!gameEnded) {
    animationFrameId = requestAnimationFrame(animateRope);
  }
}

animateRope(); // calling aninmateRope function

// ====================================
// mineral pop codes starting here (santosh)
//=====================================
// Implementing random minerals spawning in empty spaces.

const mineralImages = [
  {
    image: "/static/assets/images/small_gold.png",
    value: 25,
    size: 50,
    weight: 1,
  }, // add weight property for slow down hook speed when hook is carrying heavy minerals by Alireza
  {
    image: "/static/assets/images/big_gold.png",
    value: 50,
    size: 100,
    weight: 5,
  }, // add weight property for slow down hook speed when hook is carrying heavy minerals by Alireza
  {
    image: "/static/assets/images/small_diamond.png",
    value: 75,
    size: 50,
    weight: 1,
  }, // add weight property for slow down hook speed when hook is carrying heavy minerals by Alireza
  {
    image: "/static/assets/images/big_diamond.png",
    value: 100,
    size: 100,
    weight: 3,
  }, // add weight property for slow down hook speed when hook is carrying heavy minerals by Alireza
  { image: "/static/assets/images/stone.png", value: 0, size: 50, weight: 5 },
  {
    image: "/static/assets/images/big_stone.png",
    value: 0,
    size: 100,
    weight: 4,
  },
  {
    image: "/static/assets/images/tnt.png",
    value: 0,
    size: 80,
    weight: 1,
    type: "tnt",
  },
];
function spawnMineral() {
  //const boardRect = board.getBoundingClientRect(); // calculating board size
  //current board dimensions
  const boardWidth = board.clientWidth;
  const boardHeight = board.clientHeight;

  // Selecting random minerals from the list
  const selected =
    mineralImages[Math.floor(Math.random() * mineralImages.length)];

  const size = selected.size || 40; // size of image mineral to disolay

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
    //const overlapping = [...board.querySelectorAll(".mine")].some((mine) => {
    // const left = parseFloat(mine.style.left);
    // const top = parseFloat(mine.style.top);
    //  const existingWidth = mine.offsetWidth;
    //const existingHeight = mine.offsetHeight;

    // return (
    //    x + size > left &&
    //    y < top + existingHeight &&
    //   y + size > top
    // );
    //});

    // Alireza: keep a minimum gap between spawned items.
    const minimumGap = 30; // Pixels between item edges.

    const overlapping = [...board.querySelectorAll(".mine")].some((mine) => {
      const left = parseFloat(mine.style.left);
      const top = parseFloat(mine.style.top);
      const existingWidth = mine.offsetWidth;
      const existingHeight = mine.offsetHeight;
      return (
        x < left + existingWidth + minimumGap &&
        x + size + minimumGap > left &&
        y < top + existingHeight + minimumGap &&
        y + size + minimumGap > top
      );
    });

    if (overlapping) continue;

    // CREATING MINERAL IMAGE
    const mineral = document.createElement("img");

    mineral.src = selected.image;
    mineral.className = "mine mineral";
    mineral.dataset.value = selected.value;
    mineral.dataset.weight = selected.weight; // add weight property for slow down hook speed when hook is carrying heavy minerals by Alireza
    mineral.dataset.type = selected.type || "mineral"; // Gökhan: Identify TNT separately so it can trigger an explosion on collision.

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
  board.querySelectorAll(".mine").forEach((mine) => {
    let x = parseFloat(mine.style.left);
    let y = parseFloat(mine.style.top);

    const width = mine.offsetWidth;
    const height = mine.offsetHeight;

    const maxX = Math.max(0, board.clientWidth - width);
    const maxY = Math.max(0, board.clientHeight - height);
    const minY = Math.min(board.clientHeight * 0.43, maxY);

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
// Game over logics (santosh Nepali)
//===============================

function endGame(reason) {
  //preventing the functions from running more than once
  if (gameEnded) return;
  gameEnded = true;
  //stops the timer
  window.miniminer.stopTimer();

  // Stopping mineral spawing
  stopMineralSpawning();

  // Stop hook movement and rotation
  stateHook = "idle";
  rotatingLeft = false;
  rotatingRight = false;
  targetMine = null;

  // Stop the animation loop
  if (animationFrameId !== null) {
    cancelAnimationFrame(animationFrameId);
  }

  // Pause the game
  state.paused = true;

    const won = score >= targetScore;

  showMessage(
    won
      ? "Congratulations! You reached your target!"
      : "Time is up! Game over!"
  );

  const params = new URLSearchParams({
    level: currentLevel,
    score,
    target: targetScore,
    coins: state.coins,
  });

  const destination = won ? "/success" : "/overgame";

  setTimeout(() => {
    window.location.href = `${destination}?${params.toString()}`;
  }, 1500);
}
// Start the timer when the game page loads
window.miniminer.startTimer();
