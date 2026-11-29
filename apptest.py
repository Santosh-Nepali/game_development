from flask import Flask, render_template

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("game.html")


@app.route("/game")
def game():
    return render_template("gameMainTest.html")


if __name__ == "__main__":
    app.run(debug=True)
