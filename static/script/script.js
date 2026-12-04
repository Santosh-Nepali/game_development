"use strict";

const message = document.querySelector("#message");

// ---------- Sign up page ----------
const signupForm = document.querySelector("#signupForm");

if (signupForm) {
  const ageBox = document.querySelector("#age");

  // Friendly message if the age box is not ticked
  ageBox.addEventListener("invalid", function () {
    ageBox.setCustomValidity("You must be at least 12 years old to sign up.");
  });
  ageBox.addEventListener("change", function () {
    ageBox.setCustomValidity("");
  });

  signupForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    // backend data processing
    const firstName = document.querySelector("#firstName").value.trim();
    const lastName = document.querySelector("#lastName").value.trim();
    const email = document.querySelector("#email").value.trim();
    const password = document.querySelector("#password").value;
    try {
      const response = await fetch("/signupUser", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName: firstName,
          lastName: lastName,
          email: email,
          password: password,
          //score: 0,
          //coins: 0,
        }),
      });

      const result = await response.json();
      message.textContent = result.message;

      if (response.ok) {
        signupForm.reset();
      }
    } catch (error) {
      message.textContent = "Something went wrong. Please try again.";
      console.error(error);
    }
  });
}

// ---------- Login page ----------
const loginForm = document.querySelector("#loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // later: send the data to the Flask backend with fetch()

    message.textContent = "Login form submitted.";
    loginForm.reset();
  });
}
