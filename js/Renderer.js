import { StorageManager } from './Storage.js';

export class Renderer {
  constructor(game) {
    this.game = game;
    this.gameBoard = document.getElementById("gameBoard");
    this.storageManager = new StorageManager(); 

     this.movesStat = document.getElementById("movesStat");
    this.timeStat = document.getElementById("timeStat");
    this.scoreStat = document.getElementById("scoreStat");
    this.pairsStat = document.getElementById("pairsStat");

    this.totalGames = document.getElementById("totalGames");
    this.totalWins = document.getElementById("totalWins");
    this.totalTime = document.getElementById("totalTime");
    this.totalMoves = document.getElementById("totalMoves");
    this.easyGames = document.getElementById("easyGames");
    this.mediumGames = document.getElementById("mediumGames");
    this.hardGames = document.getElementById("hardGames");

    this.easyBestTime = document.getElementById("easyBestTime");
    this.easyBestMoves = document.getElementById("easyBestMoves");
    this.mediumBestTime = document.getElementById("mediumBestTime");
    this.mediumBestMoves = document.getElementById("mediumBestMoves");
    this.hardBestTime = document.getElementById("hardBestTime");
    this.hardBestMoves = document.getElementById("hardBestMoves");

    console.log("✅ Renderer initialized");

    this.initializeStatsTabs();
    this.loadAndRenderStats();
  }

  renderBoard(cards) {
    console.log(`🔄 Rendering ${cards.length} cards...`);
    if (!this.gameBoard) {
      console.error("❌ gameBoard not found!");
      return;
    }

    this.gameBoard.innerHTML = "";
    this.gameBoard.style.gridTemplateColumns = "repeat(4, 1fr)";

    cards.forEach((card, index) => {
      const cardElement = document.createElement("div");
      cardElement.className = "card";
      cardElement.dataset.id = index;

      if (card.isFlipped || card.isMatched) {
        cardElement.textContent = card.value;
        cardElement.classList.add("flipped");
      } else {
        cardElement.textContent = "?";
      }

      if (card.isMatched) {
        cardElement.classList.add("matched");
      }

      cardElement.addEventListener("click", () => {
        console.log(`🃏 Клик по карте ${index}`);
        const success = this.game.flipCard(index);
        if (success) {
          this.renderBoard(this.game.cards);
          this.updateCurrentStats();
        }
      });

      this.gameBoard.appendChild(cardElement);
    });

    this.updateCurrentStats();
    console.log(`✅ Rendered ${cards.length} cards`);
  }

  updateCurrentStats() {
    if (this.movesStat) {
      this.movesStat.textContent = this.game.moves;
    }

    if (this.timeStat) {
      this.timeStat.textContent = `${this.game.time}s`;
    }

    if (this.scoreStat) {
      const score = Math.max(
        0,
        1000 - this.game.moves * 10 - this.game.time * 5,
      );
      this.scoreStat.textContent = score;
    }

    if (this.pairsStat) {
      const matchedPairs =
        this.game.cards.filter((card) => card.isMatched).length / 2;
      const totalPairs = this.game.cards.length / 2;
      this.pairsStat.textContent = `${matchedPairs}/${totalPairs}`;
    }
  }

  initializeStatsTabs() {
    const tabs = document.querySelectorAll(".stat-tab");
    const contents = document.querySelectorAll(".stats-tab-content");

    console.log(
    `🔍 Found ${tabs.length} tabs, ${contents.length} contents`,
);

    tabs.forEach((tab) => {
      tab.addEventListener("click", (e) => {
        e.preventDefault();

        tabs.forEach((t) => t.classList.remove("active"));
        contents.forEach((c) => c.classList.remove("active"));

        tab.classList.add("active");
        const tabId = tab.dataset.tab;
        const contentElement = document.getElementById(`${tabId}Stats`);

        if (contentElement) {
          contentElement.classList.add("active");
          console.log(`📊 Switched to tab: ${tabId}`);

          if (tabId === "overall" || tabId === "records") {
            this.loadAndRenderStats();
          }
        }
      });
    });

    console.log("✅ Statistics tabs initialized");
  }

  loadAndRenderStats() {
    const stats = this.loadStatistics();
    const records = this.loadRecords();

    this.renderOverallStats(stats);
    this.renderRecords(records);
  }

  loadStatistics() {
    return this.storageManager.loadStatistics();
  }

  loadRecords() {
    return this.storageManager.loadRecords();
  }

  renderOverallStats(stats) {
    if (this.totalGames) {
      this.totalGames.textContent = stats.totalGames;
      this.totalWins.textContent = stats.totalWins;
      this.totalTime.textContent = `${stats.totalTime}s`;
      this.totalMoves.textContent = stats.totalMoves;

      this.easyGames.textContent = stats.byDifficulty.easy.games;
      this.mediumGames.textContent = stats.byDifficulty.medium.games;
      this.hardGames.textContent = stats.byDifficulty.hard.games;
    }
  }

  renderRecords(records) {
    if (this.easyBestTime) {
      this.easyBestTime.textContent = records.easy.time
        ? `${records.easy.time}s`
        : "--";
      this.easyBestMoves.textContent = records.easy.moves || "--";

      this.mediumBestTime.textContent = records.medium.time
        ? `${records.medium.time}s`
        : "--";
      this.mediumBestMoves.textContent = records.medium.moves || "--";

      this.hardBestTime.textContent = records.hard.time
        ? `${records.hard.time}s`
        : "--";
      this.hardBestMoves.textContent = records.hard.moves || "--";
    }
  }

  updateGameStats(isWin) {
   console.log(
    `📊 Updating game statistics: ${isWin ? "victory" : "defeat"}`,
);
    this.updateCurrentStats();
  }

  updateGameRecords() {
    console.log("🏆 Updating records");
  }
}