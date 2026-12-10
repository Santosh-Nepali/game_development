# ⛏️ Mini Miner – Mining Adventure Game

| 🚀 About Group Members                                   |
| -------------------------------------------------------- |
| **Name:** Santosh Nepali, Gökhan Korkmaz, Alireza        |
| **University:** Metropolia University of Applied Science |
| **Group:** TXL26S1-B                                     |

## 1. Project Description

**Mini Miner** is a browser-based mining adventure game developed as part of our Programming Project 2 at Metropolia University of Applied Sciences.

The game is inspired by classic mining and treasure-hunting games. Players control a miner who uses a hook and rope to collect valuable underground resources such as gold and diamonds while avoiding obstacles such as rocks and TNT.

The main objective is to collect enough valuable minerals within the given time limit to reach the target score and advance to the next level. Players must use their time wisely and make strategic decisions about which resources to collect. But in the project, we decided to limit our game into level 1 due to time constraints.

Our goal was to develop an interactive, entertaining and responsive web-based game while applying our knowledge of frontend and backend development.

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

## 5. Installation and Running Instructions

Follow these steps to run Mini Miner on the local computer.

### Prerequisites

Make sure you have installed:

- Python 3
- Git
- A web browser (Chrome, Firefox, Edge, etc.)
- Install Flask

### Step (i): Clone the repository

Open your terminal and run:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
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
4. Use the **arrow** keys to move hook.
5. Press **space bar** to launch the hook.
6. Aim for valuable minerals such as gold and diamonds.
7. Collect coins and points by retrieving minerals.
8. Use available coins to upgrade your mining equipment.(future work)
9. Reach the required target score before the timer expires.

**Tip:** Plan the movements carefully and prioritise valuable minerals to maximise score within the available time.

## 7. Team Members and Division of Work

The project was developed collaboratively by a team of three members. Each member contributed to different parts of the development process, including planning, implementation, testing and debugging.

| Team Member    | Main Responsibilities                                                                              |
| -------------- | -------------------------------------------------------------------------------------------------- |
| Alireza        | Original game concept, graphics, visual assets and frontend/game development.                      |
|                | Backend development using Python and Flask, game logic, integration, scoring system and debugging. |
| Gökhan Korkmaz | Game development, implementation of assigned features, testing and project collaboration.          |
| Santosh        |                                                                                                    |
|                |                                                                                                    |

**Note:** Responsibilities were not completely isolated. Team members also supported each other, reviewed implementations, tested functionality and worked together to solve technical challenges.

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
- Implementing a global leaderboard.
- Improving the overall gameplay experience.

## 10. Acknowledgements

This project was developed as part of the Programming Project 2 course at Metropolia University of Applied Sciences.

We would like to acknowledge the contributions of all team members and appreciate the collaboration, knowledge sharing and teamwork that helped us bring Mini Miner to life.

---

**Thank you for playing Mini Miner! ⛏️💎**

## Tools Used

Your project should use the following technologies:

- **HTML** – structure and content
- **CSS** – styling and responsive layout
- **Vanilla JavaScript** – interaction and dynamic functionality
- **Python + Flask** – backend functionality
- **HTTP / API communication** – communication between frontend and backend
- **Data storage on server side** – using e.g. text files/JSON
- **At least one clear game mechanic**, where the user's actions affect the game state

## Project idea

## Application design and planning

## Login Page (16.11.2026), Gökhan Korkmaz

Implemented the Login page based on the prototype, including form validation, password recovery link and frontend login handling.

## Login, help, main-menu and level2 pages done to be reviewed (24.11.2026), Gökhan Korkmaz

The FE of pages mentioned above done and pushed for review. The changes will be implemented in accordance with the sprint review.

## Login and Main Menu Renewed (26.11.2026), Gökhan Korkmaz

Renewed the Login and Main Menu pages according to the game prototype. Implemented the Login page with dedicated CSS and JavaScript files,
AJAX login handling and Flask integration. Updated the Main Menu layout and connected the required navigation.

## Login Verification Implemented and Tested (30.11.2026), Gökhan Korkmaz

Implemented Login verification with Flask and `users.json`. Tested successful and unsuccessful login attempts.

## Forgot Password Functionality Implemented and Tested (30.11.2026), Gökhan Korkmaz

Implemented Forgot Password functionality using Flask, AJAX, and users.json. Users can verify their email address and set a new password. The new password is hashed before being stored. Tested the complete password reset flow successfully, including login with the new password and rejection of the old password.

## Forgot Password Functionality and Page Styling Implemented and Tested (30.11.2026), Gökhan Korkmaz

Implemented Forgot Password functionality using Flask, AJAX, and `users.json`. Tested email verification and password reset successfully. Created `forgotPassword.css` and added the Mini Miner font and `main_board.webp` to the page layout. Reset Password button styling to be updated later.

## Project Update: Sign-Up Page – Project Structure and File Organization

Established the initial project structure for the Sign-Up page by organizing the application files into separate directories. The project was structured to improve code organization, maintainability, and ease of future development.

**Implementation Status:**

- Created `assets` folder for images and other visual resources
- Created `css` folder for stylesheet files
- Created `data` folder for application data
- Created `docs` folder for project documentation
- Created `html` folder for HTML pages
- Created `js` folder for JavaScript files

**Completion Date:** 9 November 2026  
**Responsible:** Santosh Nepali

## Project Update: Frontend Sign-Up Page Design and Development

Designed and successfully developed the frontend Sign-Up page based on the provided paper prototype. The implementation focused on translating the prototype into a functional, user-friendly interface that provides a clear and straightforward player registration experience.

**Implementation Status:**

- Paper prototype analysis
- User interface (UI) design
- Frontend page development
- Layout and styling
- Flask backend integration

**Completion Date:** 15 November 2026  
**Responsible:** Santosh Nepali

## Project Update: Frontend Top 10 High Scores Leaderboard Design and Development

Successfully completed the frontend design and development of the Top 10 High Scores Leaderboard based on the approved paper prototype. The interface provides a clear and organized presentation of the top-performing players and their respective rankings, ensuring a user-friendly leaderboard experience.

**Implementation Status:**

- Paper prototype analysis
- Leaderboard UI design
- Frontend development
- Player ranking layout
- Visual styling and presentation
- Flask backend integration

**Completion Date:** 17 November 2026  
**Responsible:** Santosh Nepali

## Frontend Game Over Page Design and Implementation

Completed the frontend design and initial implementation of the Game Over page based on the approved paper prototype.

**Implementation Status:**

- UI layout and structure
- Frontend component development
- Styling and visual alignment
- Functionality integration
- Testing and final refinements

**Completion Date:** 23 November 2026  
**Responsible:** Santosh Nepali

## Project Update: Sign-Up Page – Backend Integration

Successfully integrated the frontend Sign-Up page with the Flask backend. The registration process is now connected, and new player information is being successfully submitted and received by the backend.

**Implementation Status:**

- Frontend and Flask backend integration
- Player registration data submission
- Backend data reception Successfully verified
- Further validation and error handling Completed

**Completion Date:** 26 November 2026  
**Responsible:** Santosh Nepali

## Project Update: Top 10 High-Scoring Players Leaderboard – Backend Integration

Successfully implemented the Top 10 High-Scoring Players leaderboard by retrieving player information from the `users.json` file. Player records are sorted in descending order based on their scores, ensuring that only the ten highest-scoring players are displayed on the leaderboard.

**Implementation Status:**

- Player information retrieval from `users.json`
- Score-based sorting (descending order)
- Filtering and displaying the top 10 players
- Leaderboard data integration

**Completion Date:** 30 November 2026  
**Responsible:** Santosh Nepali

## Project Update: Sign-Up Page – Player Data Storage and Backend Enhancement

Successfully implemented the player data storage functionality in the Sign-Up system. The registration process now securely stores player information, including first name, last name, hashed password, score, and coin balance, in the `users.json` file. The data is permanently retained for future retrieval and use within the game.

**Implementation Status:**

- First name and last name saved
- Password hashing and secure storage done
- Initial player score saved
- Initial player coin balance saved in the json file
- Permanent player data storage in `users.json`implemented

**Completion Date:** 01 December 2026  
**Responsible:** Santosh Nepali

## Project Update: Main Game – Automatic Mineral Spawning Implementation

Successfully implemented the automatic mineral spawning functionality in the main game. Minerals now continuously appear at random positions within the minefield at two-second intervals. The spawning mechanism maintains a maximum limit of 30 minerals on the game board, ensuring a consistent and engaging gameplay experience.

**Implementation Status:**

- Automatic mineral spawning is Completed
- Random mineral positioning is Completed
- Spawning interval (every 2 seconds) is Completed
- Maximum mineral limit (30) is done
- Integration with the main game has been done

**Completion Date:** 04 December 2026  
**Responsible:** Santosh Nepali

## Game Mechanics Development and Flask Session Setup (05-06.12.2026), Gökhan Korkmaz

Mainly worked on the game's JavaScript mechanics, including hook movement, controls, aiming, mineral collection, collision detection and scoring. Also made some HTML and CSS adjustments.
Started preparing the Flask backend by adding login session support.

## Score Persistence and Hook Improvements (06-07.12.2026), Gökhan Korkmaz

Implemented and tested score and coin persistence by connecting JavaScript to the Flask backend and saving player progress in `users.json`. Improved hook aiming by reducing rotation speed and tested mineral collection and scoring.

## Project Update: Main Game – Timer and target complete

Implemented a countdown timer that continuously tracks the remaining gameplay time. When the timer reaches 00:00, the game automatically transitions to the Game Over page, displaying the player's final game results.

Implemented a target-based progression mechanism that monitors the player's score during gameplay. When the player successfully reaches or exceeds the required target score within the allocated time, the game automatically transitions to deactivate mineral pop-up.

Both game-ending conditions are successfully integrated into the game dynamics, providing players with two clear gameplay outcomes:

**Implementation Status:**

- Time Expiration: The game ends automatically when the allocated time runs out: Completed
- Target Achievement: The game ends automatically and also deactivate the operation when the player reaches the required target score within the available time.: Completed

**Completion Date:** 7 December 2026  
**Responsible:** Santosh Nepali

## Mineral Improvements (07.12.2026), Gökhan Korkmaz

Added different sizes for small and large gold and diamond minerals. Updated the spawning system to use the correct sizes and improved the logic to prevent minerals from overlapping. Started working on mineral positioning when the browser window is resized, but further testing and improvements are still needed.
