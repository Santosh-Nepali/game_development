"use strict";

/*
  High score board: shows the top 10 players on the wooden board.

  Each score is an object:  { name: "Maria", score: 4820, gold: 312 }

  Where the scores come from (first one found wins):
    1. Flask backend:  GET /highscores  ->  JSON list of scores
    2. localStorage key "miner-highscores" (a JSON list, saved by the game)
*/

async function loadScores() {
  const scoreTable = document.getElementById("scoreTable");
  try {
    const response = await fetch("/top_10");
    if (!response.ok) {
      throw new Error("Could not load scores");
    }
    const data = await response.json();
    scoreTable.innerHTML = "";

    // Player rows
    data.top_users.forEach((user, index) => {
      const row = document.createElement("div");
      row.className = "table-row";

      const values = ["", user.name, user.score, user.coins];

      values.forEach((value) => {
        const cell = document.createElement("span");
        cell.textContent = value;
        row.appendChild(cell);
      });

      scoreTable.appendChild(row);
    });
  } catch (error) {
    console.error("Error loading high scores:", error);
    scoreTable.textContent = "Unable to load high scores.";
  }
}

loadScores();
