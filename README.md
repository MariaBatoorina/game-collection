# game-collection
# 🎮 Memory Game - Card Matching Game
Educational game project for completing the JS/TS Fundamentals module (SoftServe). An interactive memory card matching game with statistics system and records. Educational project on object-oriented programming in JavaScript.

## Project Structure
memory-game/
├── index.html          
├── styles.css          
├── background-pic.jpg  
├── sounds/            
├── js/                
│   ├── main.js
│   ├── BaseGame.js
│   ├── Card.js
│   ├── Renderer.js
│   ├── Storage.js
│   └── GameCollection.js
└── README.md     

## Features

- 3 difficulty levels (Easy, Medium, Hard)
- Detailed game statistics
- Records system
- Sound effects
- Responsive design
- Data saving in LocalStorage
- Class system implementation according to assignment

## Assignment Implementation (Game Collection System)

### BaseGame Class
- ✅ `Title` field - game name
- ✅ `minMaxPlayers` field - min and max players count  
- ✅ `age` field - minimal player age
- ✅ `rating[]` array - user ratings
- ✅ `genre[]` array - game genres
- ✅ `getFullInfo()` method - full game information
- ✅ `setMyRaiting(Number)` method - add rating
- ✅ `fillDate()` method - fill game data
- ✅ `addGenre(String)` method - add genre
- ✅ `countRaiting()` method - calculate average rating

### Expansion Class (inherits from BaseGame)
- ✅ All BaseGame fields and methods
- ✅ Additional `content` field
- ✅ `getBaseGameName()` method

### Collection Class
- ✅ `gameList[]` field - games list
- ✅ `collectionName` field - collection name
- ✅ `addItem()` method - add game to collection
- ✅ `isInCollection()` method - check if game exists
- ✅ `countList()` method - count all games
- ✅ `countBaseGames()` method - count base games
- ✅ `countExpansions()` method - count expansions



