# 2D Platformer Game (JavaScript / p5.js)

## Overview
This project is a 2D side-scrolling platformer game developed using JavaScript and the p5.js library. The game allows players to control a character navigating through a dynamic environment filled with obstacles, enemies, collectables, and platforms.

The objective of the game is to explore the level, collect coins, avoid hazards such as canyons and enemies, and reach the flagpole to complete the level. The game also includes a lives system, scoring mechanism, and basic sound effects to enhance the player experience.

This project demonstrates core game development concepts including physics simulation, collision detection, camera movement, and interactive gameplay design.

---

## Features

- 🎮 Character movement (left, right, jump)  
- 🌍 Side-scrolling camera system  
- 🪙 Collectable coins with score tracking  
- ⚠️ Environmental hazards (canyons)  
- 👾 Enemy system with collision detection  
- 🧱 Platforms for vertical movement  
- 🏁 Level completion system (flagpole)  
- ❤️ Lives system with game over state  
- 🔊 Sound effects (jump sound)  
- 🌄 Dynamic environment:
  - Trees  
  - Mountains  
  - Clouds  

---

## Technologies Used

- **JavaScript (ES6)**
- **p5.js** for rendering and game loop  
- **p5.sound.js** for audio effects  
- HTML5 Canvas  

---

## How It Works

The game is built using the p5.js framework, which provides a continuous rendering loop through the `draw()` function. The application follows a structured approach where different components of the game world are updated and rendered each frame.

- The main HTML file loads all required scripts including p5.js and the main game logic :contentReference[oaicite:0]{index=0}  
- The `setup()` function initializes the canvas and game state  
- The `draw()` function handles rendering, physics updates, and game logic  
- A camera system is implemented using translation to create a scrolling effect based on player position  
- Game objects such as coins, enemies, platforms, and canyons are stored in arrays and iterated over each frame  
- Collision detection is used to:
  - Collect coins  
  - Detect falling into canyons  
  - Handle enemy interactions  
- The game includes state management for:
  - Player lives  
  - Score  
  - Game over and level completion  

---

## How to Run

1. Download or clone the project  
2. Ensure all files are in the same directory:
   - `index.html`  
   - `sketch.js`  
   - `p5.min.js`  
   - `p5.sound.min.js`  
3. Open `index.html` in a web browser  
4. Use keyboard controls to play the game  

---

## Key Learnings

- Implemented a real-time game loop using p5.js  
- Developed collision detection systems for multiple object types  
- Built a side-scrolling camera system using coordinate translation  
- Managed complex game state including lives, score, and level progression  
- Practiced structuring large JavaScript projects with multiple interacting components  
- Integrated sound effects into gameplay  

---

## Known Issues

- Some physics interactions (e.g., falling or platform detection) may be inconsistent  
- Enemy collision handling may not always reset the player smoothly  
- Limited UI feedback for player actions  

---

## Future Improvements

- Add animations for the player character  
- Improve enemy AI and behaviour  
- Add multiple levels and progression system  
- Implement smoother physics and collision handling  
- Enhance UI with menus and HUD elements  
- Add background music and more sound effects  

---