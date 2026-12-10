from flask import Flask, request, render_template, jsonify, json, session
import os
import json
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__)

app.secret_key = os.environ.get("SECRET_KEY", "dev-secret-key")

USERS_FILE = "users.json"  # File used for storing player sigup information


@app.route("/")
def home():
    return render_template("index.html")


# rendering the login page
@app.route("/login")
def login():
    return render_template("login.html")


# rendering the forgot password page
@app.route("/forgotPassword")
def forgot_password():
    return render_template("forgotPassword.html")


# creating JSON file if it does not exist
def create_users_file():
    if not os.path.exists(USERS_FILE):

        with open(USERS_FILE, "w") as file:
            json.dump([], file, indent=4)


def get_current_user():
    if "user_id" not in session:
        return None

    with open(USERS_FILE, "r") as file:
        users = json.load(file)

    for user in users:
        if user["id"] == session["user_id"]:
            return user

    return None


# Temporary API endpoint for testing and retrieving the logged-in player's account details
@app.route("/api/current-player")
def current_player():
    user = get_current_user()

    if user is None:
        return jsonify({"success": False, "message": "Not logged in"}), 401

    return jsonify(
        {
            "success": True,
            "player": {
                "id": user["id"],
                "firstName": user["firstName"],
                "lastName": user["lastName"],
                "score": user["score"],
                "coins": user["coins"],
            },
        }
    )


# Saves the player's highest game score to their account
@app.route("/api/save-score", methods=["POST"])
def save_score():
    if get_current_user() is None:
        return jsonify({"success": False, "message": "Not logged in"}), 401

    data = request.get_json(silent=True) or {}
    score = data.get("score")
    coins = data.get("coins")

    if type(score) is not int or score < 0 or type(coins) is not int or coins < 0:

        return jsonify({"success": False, "message": "Invalid score or coins"}), 400

    with open(USERS_FILE, "r") as file:
        users = json.load(file)

    for user in users:
        if user["id"] == session["user_id"]:
            user["score"] = max(int(user.get("score", 0)), score)
            user["coins"] = coins
            break
    else:
        return jsonify({"success": False, "message": "Player not found"}), 404

    with open(USERS_FILE, "w") as file:
        json.dump(users, file, indent=4)

    return jsonify({"success": True, "score": user["score"], "coins": user["coins"]})


# rendering the signup page
@app.route("/signup", methods=["GET"])
def signup_page():
    return render_template("signup.html")


#  values from Signup page are checked and store into json files
@app.route("/signupUser", methods=["POST"])
def signupUser():
    data = request.get_json()
    first_name = data.get("firstName")
    last_name = data.get("lastName")
    email = data.get("email")
    password = data.get("password")
    # score = data.get("score")
    # coins = data.get("coins")
    if not first_name or not last_name or not email or not password:
        return jsonify({"success": False, "message": "All fields are required."}), 400
    create_users_file()

    # Checking  whether email already exists
    with open("users.json", "r") as file:
        users = json.load(file)

    for user in users:
        if user["email"].lower() == email.lower():
            return (
                jsonify(
                    {"success": False, "message": "This email is already registered."}
                ),
                409,
            )

    # Creating detail of New Player
    new_user = {
        "id": len(users) + 1,
        "firstName": first_name,
        "lastName": last_name,
        "email": email,
        "password": generate_password_hash(password),
        "score": 0,
        "coins": 0,
    }

    users.append(new_user)

    # Save users into JSON file
    with open(USERS_FILE, "w") as file:
        json.dump(users, file, indent=4)

    return (
        jsonify({"success": True, "message": f"Welcome to the mine, {first_name}!"}),
        201,
    )


@app.route("/overgame")
def overgame():
    return render_template("gameover.html")


@app.route("/")
def index():
    return render_template("index.html")


# rendering the main menu page
@app.route("/main-menu")
def main_menu():
    return render_template("main-menu.html")


@app.route("/highscores")
def highscores():
    return render_template("highscore.html")


# Login API: receives the email and password submitted from the login page
@app.route("/api/login", methods=["POST"])
def api_login():
    data = request.get_json()

    email = data.get("email")
    password = data.get("password")

    # Make sure both required login fields were provided
    if not email or not password:
        return (
            jsonify({"success": False, "message": "Email and password are required"}),
            400,
        )

    # Make sure the users file exists before trying to read registered users
    create_users_file()

    # Read the registered users from the JSON file
    with open(USERS_FILE, "r") as file:
        users = json.load(file)

    # Find the user account matching the submitted email
    for user in users:
        if user["email"].lower() == email.lower():

            # Compare the submitted password with the stored password hash
            if check_password_hash(user["password"], password):
                session["user_id"] = user["id"]
                return jsonify({"success": True, "message": "Login successful!"})

    # Return the same error for an unknown email or incorrect password
    return jsonify({"success": False, "message": "Invalid email or password"}), 401


# Forgot password API: checks whether the submitted email belongs to a registered user
@app.route("/api/forgot-password", methods=["POST"])
def forgot_password_api():
    data = request.get_json()

    email = data.get("email")

    if not email:
        return jsonify({"success": False, "message": "Email is required"}), 400

    create_users_file()

    with open(USERS_FILE, "r") as file:
        users = json.load(file)

    for user in users:
        if user["email"].lower() == email.lower():
            return jsonify({"success": True, "message": "Email found"})

    return jsonify({"success": False, "message": "Email not found"}), 404


# Password reset API: updates the user's password with a new hash
@app.route("/api/reset-password", methods=["POST"])
def reset_password():
    data = request.get_json()

    email = data.get("email")
    new_password = data.get("newPassword")

    if not email or not new_password:
        return (
            jsonify(
                {"success": False, "message": "Email and new password are required"}
            ),
            400,
        )

    create_users_file()

    with open(USERS_FILE, "r") as file:
        users = json.load(file)

    for user in users:
        if user["email"].lower() == email.lower():

            user["password"] = generate_password_hash(new_password)

            with open(USERS_FILE, "w") as file:
                json.dump(users, file, indent=4)

            return jsonify({"success": True, "message": "Password reset successful!"})

    return jsonify({"success": False, "message": "Email not found"}), 404


# rendering the how to play page
@app.route("/help")
def help_page():
    return render_template("help.html")


@app.route("/highscore")
def highscore():
    return render_template("highscore.html")


# reads  JSON file, sorts players by score, and returns the top 10.
@app.route("/top_10")
def top_10():
    with open(USERS_FILE, "r") as file:
        users = json.load(file)

    top_users = sorted(users, key=lambda user: int(user.get("score", 0)), reverse=True)[
        :10
    ]

    return {
        "top_users": [
            {
                "name": f"{user.get('firstName', '')} {user.get('lastName', '')}".strip(),
                "score": user.get("score", 0),
                "coins": user.get("coins", 0),
            }
            for user in top_users
        ]
    }


@app.route("/gameMain")
def gameMain():
    return render_template("gameMain.html")

@app.route("/success")
def success():
    return render_template("success.html")

if __name__ == "__main__":
    create_users_file()
    app.run(host="127.0.0.1", port=3000, debug=True, use_reloader=True)
