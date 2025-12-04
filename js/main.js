import { BaseGame } from "./BaseGame.js";
import { Renderer } from "./Renderer.js";
import { StorageManager } from "./StorageManager.js";
import { Collection, Expansion } from "./GameCollection.js";
import { AudioManager } from "./AudioManager.js";

class App {
  constructor() {
    this.audioManager = new AudioManager();
    this.gameCollection = new Collection("Memory Games Collection");
    this.baseGame = new BaseGame("Memory Game");
    this.baseGame.fillDate(1, 4, 6, "Card", "Educational", "Family");
    this.gameCollection.addItem(this.baseGame);
    this.renderer = new Renderer(this.baseGame);
    this.baseGame.setRenderer(this.renderer);
    this.baseGame.setAudioManager(this.audioManager);

    console.log("Collection info:", this.gameCollection.getCollectionInfo());

    this.initializeStartScreenListeners();
    this.createSoundControls();
  }

  createSoundControls() {
    const gameControls = document.querySelector(".game-controls");
    if (!gameControls) return;

    const soundBtn = document.createElement("button");
    soundBtn.id = "soundToggle";
    soundBtn.innerHTML = "🔊 Sound";
    soundBtn.className = "sound-btn";
    soundBtn.title = "Toggle sound on/off";

    soundBtn.addEventListener("click", () => {
      const isOn = this.audioManager.toggleMute();
      soundBtn.innerHTML = isOn ? "🔊 Sound" : "🔇 Muted";
      soundBtn.classList.toggle("muted", !isOn);
      this.audioManager.playClick();
    });

    gameControls.appendChild(soundBtn);
  }

  initializeStartScreenListeners() {
    const difficultyButtons = document.querySelectorAll(".difficulty-btn");
    difficultyButtons.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        this.audioManager.playClick();
        const difficulty = e.currentTarget.dataset.level;
        this.startGame(difficulty);
      });
    });
  }

  initializeGameScreenListeners() {
    const buttons = ["restart", "playAgain", "mainMenu"];
    buttons.forEach((btnId) => {
      const btn = document.getElementById(btnId);
      if (btn) {
        btn.addEventListener("click", () => {
          this.audioManager.playClick();
        });
      }
    });

    const restartBtn = document.getElementById("restart");
    if (restartBtn) {
      restartBtn.addEventListener("click", () => {
        console.log("Restart button clicked");
        this.restartGame();
      });
    }

    const difficultySelect = document.getElementById("difficulty");
    if (difficultySelect) {
      difficultySelect.addEventListener("change", (e) => {
        this.audioManager.playClick();
        console.log(`Difficulty changed to: ${e.target.value}`);
        this.baseGame.setDifficulty(e.target.value);
        this.restartGame();
      });
    }

    const closeModalBtn = document.querySelector(".close");
    if (closeModalBtn) {
      closeModalBtn.addEventListener("click", () => {
        this.audioManager.playClick();
        this.closeWinModal();
      });
    }

    const playAgainBtn = document.getElementById("playAgain");
    if (playAgainBtn) {
      playAgainBtn.addEventListener("click", () => {
        this.closeWinModal();
        this.restartGame();
      });
    }

    const mainMenuBtn = document.getElementById("mainMenu");
    if (mainMenuBtn) {
      mainMenuBtn.addEventListener("click", () => {
        this.closeWinModal();
        this.showMainMenu();
      });
    }
  }

  startGame(difficulty) {
    this.audioManager.playClick();
    const startScreen = document.getElementById("startScreen");
    if (startScreen) {
      startScreen.style.display = "none";
    }

    const gameScreen = document.getElementById("gameScreen");
    if (gameScreen) {
      gameScreen.style.display = "block";
    }

    this.baseGame.setDifficulty(difficulty);
    this.baseGame.initializeGame();
    this.renderer.renderBoard(this.baseGame.cards);

    const difficultySelect = document.getElementById("difficulty");
    if (difficultySelect) {
      difficultySelect.value = difficulty;
    }

    this.initializeGameScreenListeners();
  }

  restartGame() {
    console.log("Restarting game...");
    this.audioManager.playClick();
    this.baseGame.initializeGame();
    this.renderer.renderBoard(this.baseGame.cards);
    console.log("Game restarted!");
  }

  closeWinModal() {
    const modal = document.getElementById("winModal");
    if (modal) {
      modal.style.display = "none";
    }
  }

  showMainMenu() {
    this.audioManager.playClick();
    this.closeWinModal();
    const gameScreen = document.getElementById("gameScreen");
    const startScreen = document.getElementById("startScreen");

    if (gameScreen && startScreen) {
      gameScreen.style.display = "none";
      startScreen.style.display = "flex";
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  try {
    window.app = new App();
    console.log("Application started successfully!");
  } catch (error) {
    console.error("Error starting application:", error);
    alert("Error starting the game. Check console.");
  }
});