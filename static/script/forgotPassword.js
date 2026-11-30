"use strict";

const forgotPasswordForm = document.querySelector("#forgotPasswordForm");
const newPasswordField = document.querySelector("#newPasswordField");

if (forgotPasswordForm) {
    forgotPasswordForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const email = document.querySelector("#email").value;
        const newPassword = document.querySelector("#newPassword").value;
        const message = document.querySelector("#message");

        // If the new password field is hidden, first check the email.
        if (newPasswordField.style.display === "none") {

            fetch("/api/forgot-password", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email
                })
            })
            .then(response => response.json())
            .then(data => {
                message.textContent = data.message;

                if (data.success) {
                    newPasswordField.style.display = "block";
                }
            })
            .catch(error => {
                console.error("Forgot password error:", error);
                message.textContent = "Something went wrong. Please try again.";
            });

        } else {

            // If the email was found, send the new password to Flask.
            fetch("/api/reset-password", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email,
                    newPassword: newPassword
                })
            })
            .then(response => response.json())
            .then(data => {
                message.textContent = data.message;
            })
            .catch(error => {
                console.error("Password reset error:", error);
                message.textContent = "Something went wrong. Please try again.";
            });
        }
    });
}