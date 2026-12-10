"use strict";

const exitButton = document.getElementById("exit-game");
const exitMessage = document.getElementById("exit-message");

exitButton.addEventListener("click", () => {
  window.close();

  // Browsers may prevent closing a manually opened tab.
  exitMessage.textContent =
    "Please close this browser tab to exit the game.";
});