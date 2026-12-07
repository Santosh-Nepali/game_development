# Mini Miner

🚀 About Group Members:
Name: Santosh Nepali, Alireza, Gökhan Korkmaz
University: Metropolia University of Applied Science
Faculty of Technology, Bachelor of Information Technology
Group: TXL26S1-B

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

- Created `assets` folder for images and other visual resources: Completed
- Created `css` folder for stylesheet files: Completed
- Created `data` folder for application data: Completed
- Created `docs` folder for project documentation: Completed
- Created `html` folder for HTML pages: Completed
- Created `js` folder for JavaScript files: Completed

**Completion Date:** 9 November 2026  
**Responsible:** Santosh Nepali

## Project Update: Frontend Sign-Up Page Design and Development

Designed and successfully developed the frontend Sign-Up page based on the provided paper prototype. The implementation focused on translating the prototype into a functional, user-friendly interface that provides a clear and straightforward player registration experience.

**Implementation Status:**

- Paper prototype analysis: Completed
- User interface (UI) design: Completed
- Frontend page development: Completed
- Layout and styling: Completed
- Flask backend integration: pending

**Completion Date:** 15 November 2026  
**Responsible:** Santosh Nepali

## Project Update: Frontend Top 10 High Scores Leaderboard Design and Development

Successfully completed the frontend design and development of the Top 10 High Scores Leaderboard based on the approved paper prototype. The interface provides a clear and organized presentation of the top-performing players and their respective rankings, ensuring a user-friendly leaderboard experience.

**Implementation Status:**

- Paper prototype analysis: Completed
- Leaderboard UI design: Completed
- Frontend development: Completed
- Player ranking layout: Completed
- Visual styling and presentation: Completed
- Flask backend integration: pending

**Completion Date:** 17 November 2026  
**Responsible:** Santosh Nepali

## Frontend Game Over Page Design and Implementation

Completed the frontend design and initial implementation of the Game Over page based on the approved paper prototype.

**Implementation Status:**

- UI layout and structure: Completed
- Frontend component development: Completed
- Styling and visual alignment: Completed
- Functionality integration: Pending
- Testing and final refinements: Pending

**Completion Date:** 23 November 2026  
**Responsible:** Santosh Nepali

## Project Update: Sign-Up Page – Backend Integration

Successfully integrated the frontend Sign-Up page with the Flask backend. The registration process is now connected, and new player information is being successfully submitted and received by the backend.

**Implementation Status:**

- Frontend and Flask backend integration: Completed
- Player registration data submission: Completed
- Backend data reception: Successfully verified
- Further validation and error handling: Completed

**Completion Date:** 26 November 2026  
**Responsible:** Santosh Nepali

## Project Update: Top 10 High-Scoring Players Leaderboard – Backend Integration

Successfully implemented the Top 10 High-Scoring Players leaderboard by retrieving player information from the `users.json` file. Player records are sorted in descending order based on their scores, ensuring that only the ten highest-scoring players are displayed on the leaderboard.

**Implementation Status:**

- Player information retrieval from `users.json`: Completed
- Score-based sorting (descending order): Completed
- Filtering and displaying the top 10 players: Completed
- Leaderboard data integration: Completed

**Completion Date:** 30 November 2026  
**Responsible:** Santosh Nepali

## Project Update: Sign-Up Page – Player Data Storage and Backend Enhancement

Successfully implemented the player data storage functionality in the Sign-Up system. The registration process now securely stores player information, including first name, last name, hashed password, score, and coin balance, in the `users.json` file. The data is permanently retained for future retrieval and use within the game.

**Implementation Status:**

- First name and last name storage: Completed
- Password hashing and secure storage: Completed
- Initial player score storage: Completed
- Initial player coin balance storage: Completed
- Permanent player data storage in `users.json`: Completed

**Completion Date:** 01 December 2026  
**Responsible:** Santosh Nepali

## Project Update: Main Game – Automatic Mineral Spawning Implementation

Successfully implemented the automatic mineral spawning functionality in the main game. Minerals now continuously appear at random positions within the minefield at two-second intervals. The spawning mechanism maintains a maximum limit of 30 minerals on the game board, ensuring a consistent and engaging gameplay experience.

**Implementation Status:**

- Automatic mineral spawning: Completed
- Random mineral positioning: Completed
- Spawning interval (every 2 seconds): Completed
- Maximum mineral limit (30): Completed
- Integration with the main game: Completed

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