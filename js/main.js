import { BaseGame } from "./BaseGame.js";  
import { Renderer } from './Renderer.js';
import { StorageManager } from './Storage.js';
import { Collection, Expansion } from './GameCollection.js';

class App {
    constructor() {
        this.gameCollection = new Collection("Memory Games Collection");
        this.baseGame = new BaseGame("Memory Game");
        this.baseGame.fillData(1, 4, 6, "Card", "Educational", "Family");
        // Добавляем начальные оценки (опционально)
        this.baseGame.setMyRating(8);
        this.baseGame.setMyRating(9);
        this.gameCollection.addItem(this.baseGame);
        this.renderer = new Renderer(this.baseGame);
        this.baseGame.setRenderer(this.renderer);
        
        console.log("✅ App initialized");
        console.log("📊 Collection info:", this.gameCollection.getCollectionInfo());
        
        this.initializeStartScreenListeners();
    }

    initializeStartScreenListeners() {
        const difficultyButtons = document.querySelectorAll('.difficulty-btn');
        console.log(`Difficulty buttons found: ${difficultyButtons.length}`);
        
        difficultyButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const difficulty = e.currentTarget.dataset.level;
                console.log(`🎯 CLICK: Difficulty selected: ${difficulty}`);
                this.startGame(difficulty);
            });
        });
    }

    initializeGameScreenListeners() {
        const restartBtn = document.getElementById('restart');
        if (restartBtn) {
            restartBtn.addEventListener('click', () => {
                console.log("🔄 Restart button clicked");
                this.restartGame();
            });
        }

        const difficultySelect = document.getElementById('difficulty');
        if (difficultySelect) {
            difficultySelect.addEventListener('change', (e) => {
                console.log(`📊 Difficulty changed to: ${e.target.value}`);
                this.baseGame.setDifficulty(e.target.value);
                this.restartGame();
            });
        }

        const closeModalBtn = document.querySelector('.close');
        if (closeModalBtn) {
            closeModalBtn.addEventListener('click', () => {
                this.closeWinModal();
            });
        }

        const playAgainBtn = document.getElementById('playAgain');
        if (playAgainBtn) {
            playAgainBtn.addEventListener('click', () => {
                this.closeWinModal();
                this.restartGame();
            });
        }

        const mainMenuBtn = document.getElementById('mainMenu');
        if (mainMenuBtn) {
            mainMenuBtn.addEventListener('click', () => {
                this.closeWinModal();
                this.showMainMenu();
            });
        }

        const rateGameBtn = document.getElementById('rateGame');
        if (!rateGameBtn) {
            this.createRatingButton();
        }

        console.log("✅ Game handlers installed");
    }

    startGame(difficulty) {
        console.log(`🚀 Starting the game with difficulty: ${difficulty}`);
        
        const startScreen = document.getElementById('startScreen');
        if (startScreen) {
            startScreen.style.display = 'none';
            console.log("🎭 Start screen hidden");
        }
        
        const gameScreen = document.getElementById('gameScreen');
        if (gameScreen) {
            gameScreen.style.display = 'block';
            console.log("🎮 Game screen displayed");
        }
        
        this.baseGame.setDifficulty(difficulty);
        console.log("🃏 Initializing cards...");
        this.baseGame.initializeGame();
        console.log("🎨 Rendering field...");
        this.renderer.renderBoard(this.baseGame.cards);
        
        const difficultySelect = document.getElementById('difficulty');
        if (difficultySelect) {
            difficultySelect.value = difficulty;
        }
        
        this.initializeGameScreenListeners();
        
        console.log(`✅ Game started! Difficulty: ${difficulty}`);
    }

    restartGame() {
        console.log("🔄 Restarting game...");
        this.baseGame.initializeGame();
        this.renderer.renderBoard(this.baseGame.cards);
        console.log("✅ Game restarted!");
    }

    closeWinModal() {
        const modal = document.getElementById('winModal');
        if (modal) {
            modal.style.display = 'none';
        }
    }

    showMainMenu() {
        this.closeWinModal();
        const gameScreen = document.getElementById('gameScreen');
        const startScreen = document.getElementById('startScreen');
        
        if (gameScreen && startScreen) {
            gameScreen.style.display = 'none';
            startScreen.style.display = 'flex';
        }
    }

    // Method to demonstrate working with expansions
    demonstrateExpansions() {
        console.log("=== Creating expansion ===");
        
        const advancedExpansion = new Expansion(
            "Memory Game: Advanced Pack", 
            "Memory Game"
        );
        
        advancedExpansion.fillData(2, 6, 8, "Card", "Expansion", "Hard");
        advancedExpansion.setContent("Additional difficulty levels and new symbols");
        advancedExpansion.setMyRating(9);
        
        this.gameCollection.addItem(advancedExpansion);
        
        console.log("Expansion created:", advancedExpansion.getFullInfo());
        console.log("Base game name:", advancedExpansion.getBaseGameName());
        console.log("Updated collection:", this.gameCollection.getCollectionInfo());
    }
}

console.log("📝 DOMContentLoaded - start");
document.addEventListener('DOMContentLoaded', () => {
    console.log("🎮 Application initialization...");
    try {
        const app = new App();
        
        // For testing purposes, you can uncomment:
        // app.demonstrateExpansions();
        
        console.log("✨ Application started successfully!");
    } catch (error) {
        console.error("❌ Error starting application:", error);
        alert("Error starting the game. Check console.");
    }
});