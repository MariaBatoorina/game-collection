import { Card } from "./Card.js";

export class BaseGame {
    constructor(title) {
        this.title = title;
        this.minMaxPlayers = { min: 1, max: 4 };
        this.age = 6;
        this.rating = [];
        this.genre = [];
        
        this.cards = [];
        this.flippedCards = [];
        this.moves = 0;
        this.time = 0;
        this.timer = null;
        this.isPlaying = true;
        this.isChecking = false;
        this.difficulty = "medium";

        console.log("✅ BaseGame initialized:", this.title);

        this.createConfetti = this.createConfetti.bind(this);
        this.showWinMessage = this.showWinMessage.bind(this);
    }

    getFullInfo() {
        return {
            title: this.title,
            players: this.minMaxPlayers,
            age: this.age,
            averageRating: this.countRating(),
            genres: this.genre,
            totalRatings: this.rating.length,
            // Additional game information
            difficulty: this.difficulty,
            currentMoves: this.moves,
            currentTime: this.time
        };
    }

    setMyRating(ratingValue) {
        if (ratingValue >= 1 && ratingValue <= 10) {
            this.rating.push(ratingValue);
            console.log(`⭐ Rating ${ratingValue} added to "${this.title}"`);
            return true;
        } else {
            console.log("⚠️ Rating must be between 1 and 10");
            return false;
        }
    }

    fillData(minPlayers, maxPlayers, age, ...genres) {
        this.minMaxPlayers = { min: minPlayers, max: maxPlayers };
        this.age = age;
        this.genre = genres;
        console.log(`📝 Game data updated for "${this.title}"`);
    }

    addGenre(genre) {
        if (!this.genre.includes(genre)) {
            this.genre.push(genre);
            console.log(`🏷️ Genre "${genre}" added to "${this.title}"`);
        }
    }

    countRating() {
        if (this.rating.length === 0) return 0;
        const sum = this.rating.reduce((acc, curr) => acc + curr, 0);
        return (sum / this.rating.length).toFixed(1);
    }

      createCards() {
    this.cards = []; 

    const difficultySettings = {
      easy: { pairs: 4, symbols: ["🍎", "🍌", "🍒", "🍕"] },
      medium: { pairs: 6, symbols: ["🍎", "🍌", "🍒", "🍕", "⚽", "🎮"] },
      hard: {
        pairs: 8,
        symbols: ["🍎", "🍌", "🍒", "🍕", "⚽", "🎮", "🚗", "🏠"],
      },
    };

    const settings = difficultySettings[this.difficulty];
    let cardId = 0;

    settings.symbols.slice(0, settings.pairs).forEach((symbol) => {
      this.cards.push(new Card(symbol, cardId));
      cardId++;
      this.cards.push(new Card(symbol, cardId));
      cardId++;
    });

    console.log(
      `✅ Created ${this.cards.length} cards (${this.difficulty} level)`,
    );
    return this.cards;
  }

    setDifficulty(level) {
        this.difficulty = level;
        console.log(`🎯 Difficulty set to: ${level}`);
    }

    shuffleCards() {
    // Fisher-Yates algorithm
    for (let i = this.cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
    }
  }

    initializeGame() {
    this.createCards();
    this.shuffleCards();
    this.moves = 0;
    this.time = 0;
    this.isPlaying = true;
    this.isChecking = false;
    this.flippedCards = [];

    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }

    return this.cards;
  }

    setRenderer(renderer) {
        this.renderer = renderer;
    }

      startTimer() {
    this.timer = setInterval(() => {
      this.time++;
      if (
        this.renderer &&
        typeof this.renderer.updateCurrentStats === "function"
      ) {
        this.renderer.updateCurrentStats();
      } else {
        console.warn("⚠️ Renderer or updateCurrentStats are not available");
      }
    }, 1000);
  }

      flipCard(cardId) {
    if (this.moves === 0 && this.flippedCards.length === 0) {
      this.startTimer();
    }

    const card = this.cards[cardId];

    if (
      card.isFlipped ||
      card.isMatched ||
      this.flippedCards.length >= 2 ||
      this.isChecking ||
      !this.isPlaying
    ) {
      console.log("❌ Can't flip now");
      return false;
    }

    card.flip();
    this.flippedCards.push(card);

    console.log(`🔄 Flipped card ${cardId}: ${card.value}`);

    if (this.flippedCards.length === 2) {
      this.isChecking = true;
      setTimeout(() => {
        this.checkMatch();
        if (this.renderer) {
          this.renderer.renderBoard(this.cards);
        }
        this.isChecking = false;
      }, 1000);
    }

    return true;
  }

    checkMatch() {
    const [card1, card2] = this.flippedCards;

    if (card1.value === card2.value) {
      card1.match();
      card2.match();
      console.log("🎉 Pair found!", card1.value);

      if (this.checkWin()) {
        return; 
      }
    } else {
      console.log("❌ Not a match:", card1.value, card2.value);
      card1.flip();
      card2.flip();
    }

    this.flippedCards = [];
    this.moves++;
    console.log(`📊 Moves: ${this.moves}`);
  }

    checkWin() {
    const allMatched = this.cards.every((card) => card.isMatched);

    if (allMatched) {
      console.log("🎉🎉🎉 YOU WIN! 🎉🎉🎉");
      console.log(
        `Game completed in ${this.moves} moves and ${this.time} seconds`,
      );

      if (this.renderer) {
        this.renderer.updateGameStats(true);
        this.renderer.updateGameRecords();
      }

      this.endGame();
      return true;
    }
    return false;
  }

    showWinMessage() {
    const modal = document.getElementById("winModal");
    const winMoves = document.getElementById("winMoves");
    const winTime = document.getElementById("winTime");
    const winRating = document.getElementById("winRating");
    const winDifficulty = document.getElementById("winDifficulty");

    winMoves.textContent = this.moves;
    winTime.textContent = `${this.time}s`;
    winRating.textContent = this.calculateRating();
    winDifficulty.textContent =
      this.difficulty.charAt(0).toUpperCase() + this.difficulty.slice(1);

    modal.style.display = "block";

    this.createConfetti();
  }

  createConfetti() {
    const colors = [
      "#ff6b6b",
      "#4ecdc4",
      "#45b7d1",
      "#96ceb4",
      "#feca57",
      "#ff9ff3",
    ];

    for (let i = 0; i < 50; i++) {
      const confetti = document.createElement("div");
      confetti.className = "confetti";
      confetti.style.left = Math.random() * 100 + "vw";
      confetti.style.top = "-10px";
      confetti.style.background =
        colors[Math.floor(Math.random() * colors.length)];
      confetti.style.animationDelay = Math.random() * 2 + "s";
      document.body.appendChild(confetti);

      setTimeout(() => {
        confetti.remove();
      }, 3000);
    }
  }

  calculateRating() {
    let rating = 5;
    const difficultyMultiplier = { easy: 1, medium: 1.2, hard: 1.5 };
    const maxMoves = { easy: 20, medium: 30, hard: 40 };
    const maxTime = { easy: 60, medium: 90, hard: 120 };

    if (this.moves > maxMoves[this.difficulty]) rating--;
    if (this.moves > maxMoves[this.difficulty] * 1.5) rating--;
    if (this.time > maxTime[this.difficulty]) rating--;
    if (this.time > maxTime[this.difficulty] * 1.5) rating--;

    return `${rating}/5 ⭐ (${this.difficulty})`;
  }


    endGame() {
  this.isPlaying = false;
  if (this.timer) {
    clearInterval(this.timer);
  }

  if (this.renderer && this.renderer.storageManager) {
    const storage = this.renderer.storageManager;
  
    const stats = storage.updateStats(
      this.difficulty,
      true, 
      this.time,
      this.moves
    );
    
    const records = storage.updateRecord(
      this.difficulty,
      this.time,
      this.moves
    );
    
    this.renderer.loadAndRenderStats();
  }

  this.showWinMessage();
}
}