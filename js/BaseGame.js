import { Card } from "./Card.js";

export class BaseGame {
  constructor(title) {
    this.Title = title;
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
    this.audioManager = null;

    this.showWinMessage = this.showWinMessage.bind(this);
  }

  getFullInfo() {
    return {
      title: this.Title,
      players: this.minMaxPlayers,
      age: this.age,
      averageRating: this.countUserRating(),
      genres: this.genre,
      totalRatings: this.rating.length,
      difficulty: this.difficulty,
      currentMoves: this.moves,
      currentTime: this.time,
    };
  }

  setAudioManager(audioManager) {
    this.audioManager = audioManager;
  }

  setMyRating(ratingValue) {
    if (ratingValue >= 1 && ratingValue <= 10) {
      this.rating.push(ratingValue);
      console.log(`Rating ${ratingValue} added to "${this.Title}"`);
      return true;
    } else {
      console.log("Rating must be between 1 and 10");
      return false;
    }
  }

  fillDate(minPlayers, maxPlayers, age, ...genres) {
    this.minMaxPlayers = { min: minPlayers, max: maxPlayers };
    this.age = age;
    this.genre = genres;
    return this;
  }

  addGenre(genre) {
    if (!this.genre.includes(genre)) {
      this.genre.push(genre);
    }
  }

  countUserRating() {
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

    return this.cards;
  }

  setDifficulty(level) {
    this.difficulty = level;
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
        this.renderer?.updateCurrentStats?.(); 
    }, 1000);
}

  flipCard(cardId) {
    if (this.moves === 0 && this.flippedCards.length === 0) {
        this.startTimer();
    }

    const card = this.cards[cardId];
    const canFlip = !card.isFlipped && 
                   !card.isMatched && 
                   this.flippedCards.length < 2 && 
                   !this.isChecking && 
                   this.isPlaying;
    
    if (!canFlip) return false;

    card.flip();
    this.flippedCards.push(card);

    if (this.audioManager) {
        this.audioManager.playFlip();
    }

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

      if (this.audioManager) {
        this.audioManager.playMatch();
      }

      if (this.checkWin()) {
        return;
      }
    } else {
      card1.flip();
      card2.flip();
    }

    this.flippedCards = [];
    this.moves++;
  }

  checkWin() {
    const allMatched = this.cards.every((card) => card.isMatched);

    if (allMatched) {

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
    winRating.textContent = this.calculateGameScore();
    winDifficulty.textContent =
      this.difficulty.charAt(0).toUpperCase() + this.difficulty.slice(1);

    modal.style.display = "block";
  }

  calculateGameScore() {
    let stars = 5;
    const maxMoves = { easy: 20, medium: 30, hard: 40 };
    const maxTime = { easy: 60, medium: 90, hard: 120 };

    if (this.moves > maxMoves[this.difficulty]) stars--;
    if (this.moves > maxMoves[this.difficulty] * 1.5) stars--;
    if (this.time > maxTime[this.difficulty]) stars--;
    if (this.time > maxTime[this.difficulty] * 1.5) stars--;

    stars = Math.max(1, stars);
    
    return `${stars}/5 ⭐`;
}

  endGame() {
    this.isPlaying = false;
    if (this.timer) {
      clearInterval(this.timer);
    }

    if (this.renderer && this.renderer.storageManager) {
      const storage = this.renderer.storageManager;
      storage.updateStats(this.difficulty, true, this.time, this.moves);
      storage.updateRecord(this.difficulty, this.time, this.moves);
      this.renderer.loadAndRenderStats();
    }

    if (this.audioManager) {
      this.audioManager.playWin();
    }

    this.showWinMessage();
  }
}
