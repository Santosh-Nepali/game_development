"use strict";

const params = new URLSearchParams(window.location.search);

for (const name of ["level", "score", "target", "coins"]) {
  const value = Number(params.get(name));

  document.getElementById(name).textContent =
    Number.isFinite(value) && value >= 0
      ? Math.floor(value).toLocaleString("en-US")
      : "0";
}