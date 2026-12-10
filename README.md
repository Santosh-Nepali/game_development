# ⛏️ Mini Miner – Mining Adventure Game

| 🚀 About Group Members                                     |
| ---------------------------------------------------------- |
| **Name:** Santosh Nepali, Gökhan Korkmaz, Alireza Mohamady |
| **University:** Metropolia University of Applied Science   |
| **Group:** TXL26S1-B                                       |

## 1. Project Description

**Mini Miner** is a browser-based mining adventure game developed as part of our Programming Project 2 at Metropolia University of Applied Sciences.

The game is inspired by classic mining and treasure-hunting games. Players control a miner who uses a hook and rope to collect valuable underground resources such as gold and diamonds while avoiding obstacles such as rocks and TNT.

The main objective is to collect enough valuable minerals within the given time limit to reach the target score and advance to the next level. Players must use their time wisely and make strategic decisions about which resources to collect. But in the project, we decided to limit our game into level 1 due to time constraints.

Our goal was to develop an interactive, entertaining and responsive web-based game while applying our knowledge of frontend and backend development.

![App Screenshot](https://github.com/Santosh-Nepali/game_development/blob/main/static/assets/images/forreadme.png)

## 2. Game Objective

The main objective of Mini Miner is to collect valuable minerals and achieve the required target score before the countdown timer reaches zero.

Players can:

- Launch a hook to collect minerals.
- Collect different types of gold and diamonds.
- Avoid or deal with obstacles such as rocks and TNT.
- Earn points and coins by collecting valuable resources.
- Upgrade mining equipment using collected coins(future implementation).
- Complete levels by reaching the required target.

The game ends when the time runs out or the player successfully reaches the final target of the corresponding level.

## 3. Main Features and Functionality

### Gameplay

- Hook and rope mechanics for collecting underground resources.
- Keyboard controls for player interaction.
- Automatic hook extension and retraction.
- Collision detection between the hook and minerals.

### Mining System

- Different types of collectible resources, including small gold, big gold, small diamonds and big diamonds.
- Different point values for different minerals.
- Obstacles such as rocks and TNT that affect time consumptions.
- Automatic generation of minerals within the game area.
- Limited mineral generation i.e. 30 minerals to maintain balanced gameplay within fixed time interval i.e. 2 seconds.

### Scoring and Progression

- Real-time score updates.
- Coin collection system.
- Countdown timer.
- Level progression based on the target score(future work).
- Game-over functionality when the time limit expires or the game is completed.
- Players score is saved in json file when user meets the target of level within time limit.

### Equipment and Upgrades (future work)

- Mining equipment upgrade functionality.
- Upgrade costs based on available coins.
- Improved equipment to support more effective mining.

### User Interface

- Game dashboard displaying relevant information, including score, coins and remaining time.
- Start game functionality.
- Game-over screen displaying the player's final score.
- Responsive game layout for different screen sizes.

## 4. Technologies Used

The project was developed using the following technologies:

| Technology              | Purpose                                                      |
| ----------------------- | ------------------------------------------------------------ |
| HTML5                   | Structure of the web pages and game interface                |
| CSS3                    | Styling, layout, animations and responsive design            |
| JavaScript (Vanilla JS) | Game mechanics, interactions, collision detection and timer  |
| Python                  | Backend application logic                                    |
| Flask                   | Web framework and backend routing                            |
| JSON                    | Data storage for player information and scores               |
| Git                     | Version control                                              |
| GitHub                  | Source code management and team collaboration                |
| Trello                  | Project managenment tool used to plan, organize & track task |
| whatsapp                | Communication channel for the group updates in the           |

## 5. Installation and Running Instructions

Follow these steps to run Mini Miner on the local computer.

### Prerequisites

Make sure you have installed:

- Python 3
- Git
- A web browser (Chrome, Firefox, Edge, etc.)
- Install Flask
- IDE VS-Code Application

### Step (i): Clone the repository

Open your terminal and run:

```bash
git clone PROJECT_GITHUB_REPOSITORY_URL
```

Navigate to the project directory:

```bash
cd YOUR_PROJECT_FOLDER
```

### Step (ii): Create a virtual environment

```bash
python3 -m venv venv
```

### Step (iii): Activate the virtual environment

**macOS / Linux:**

```bash
source venv/bin/activate
```

**Windows:**

```bash
venv\Scripts\activate
```

### Step (iv): Install dependencies

```bash
pip install -r requirements.txt
```

### Step (v): Start the Flask application

Run the following command:

```bash
python app.py
```

### Step (vi): Open the game

Open your browser and visit:

```text
http://127.0.0.1:5000
```

You should now be able to access and play Mini Miner.

## 6. How to Play

1. Open the application in your browser.
2. Sign up if you are new user or login if you have registered user.
3. Start the game using the Start Game button.
4. Use the **Left & Right Arrow** keys to move hook.
5. Press **space bar** to launch the hook.
6. Aim for valuable minerals such as gold and diamonds.
7. Collect coins and points by retrieving minerals.
8. Use available coins to upgrade your mining equipment.(future work)
9. Reach the required target score before the timer expires.

**Tip:** Plan the movements carefully and prioritise valuable minerals to maximise score within the available time.

## 8. Development and Collaboration

We used Git and GitHub to manage the source code and collaborate throughout the development process.

Our development process included:

- Dividing the project into smaller tasks.
- Developing and testing individual features.
- Sharing code and integrating different components.
- Identifying and fixing bugs.
- Testing the game locally before implementation.
- Discussing improvements and resolving development challenges as a team.

## 9. Future Improvements

Due to the project timeline, some additional features were left for future development. Possible improvements include:

- Adding more challenging levels.
- Introducing additional minerals and obstacles.
- Improving animations and sound effects.
- Adding more equipment and upgrade options.
- Implementing authentication and cybersecurity best practices for the existing sign-up and password reset functionalities.
- Improving the overall gameplay experience.
- logout

## 10. Acknowledgements

This project was developed as part of the Programming Software-2 course at Metropolia University of Applied Sciences.

We would like to acknowledge the contributions of all team members and appreciate the collaboration, knowledge sharing and teamwork that helped us bring Mini Miner to life.

---

**Thank you for playing Mini Miner! ⛏️💎**
