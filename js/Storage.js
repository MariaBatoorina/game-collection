class StorageManager {
  constructor() {
    this.statsKey = "memoryGame_statistics";
    this.recordsKey = "memoryGame_records";
  }

  saveStatistics(stats) {
    try {
      localStorage.setItem(this.statsKey, JSON.stringify(stats));
      console.log("📊 Statistics saved");
      return true;
    } catch (error) {
      console.error("Error saving statistics:", error);
      return false;
    }
  }

  loadStatistics() {
    try {
      const data = JSON.parse(localStorage.getItem(this.statsKey));
      return data || this.getDefaultStats();
    } catch (error) {
      console.error("Error loading statistics:", error);
      return this.getDefaultStats();
    }
  }

  getDefaultStats() {
    return {
      totalGames: 0,
      totalWins: 0,
      totalTime: 0,
      totalMoves: 0,
      byDifficulty: {
        easy: { games: 0, wins: 0 },
        medium: { games: 0, wins: 0 },
        hard: { games: 0, wins: 0 },
      },
    };
  }

  saveRecords(records) {
    try {
      localStorage.setItem(this.recordsKey, JSON.stringify(records));
      console.log("🏆 Records saved");
      return true;
    } catch (error) {
      console.error("Error saving records:", error);
      return false;
    }
  }

  loadRecords() {
    try {
      const data = JSON.parse(localStorage.getItem(this.recordsKey));
      return data || this.getDefaultRecords();
    } catch (error) {
      console.error("Error loading records:", error);
      return this.getDefaultRecords();
    }
  }

  getDefaultRecords() {
    return {
      easy: { time: null, moves: null },
      medium: { time: null, moves: null },
      hard: { time: null, moves: null },
    };
  }

  updateRecord(difficulty, time, moves) {
    const records = this.loadRecords();

    if (!records[difficulty].time || time < records[difficulty].time) {
      records[difficulty].time = time;
    }

    if (!records[difficulty].moves || moves < records[difficulty].moves) {
      records[difficulty].moves = moves;
    }

    this.saveRecords(records);
    return records;
  }

  updateStats(difficulty, isWin, time, moves) {
    const stats = this.loadStatistics();

    stats.totalGames++;
    stats.totalTime += time;
    stats.totalMoves += moves;

    if (isWin) {
      stats.totalWins++;
      stats.byDifficulty[difficulty].wins++;
    }

    stats.byDifficulty[difficulty].games++;

    this.saveStatistics(stats);
    return stats;
  }
}

export { StorageManager };
