import { BaseGame } from "./BaseGame.js";

export class Expansion extends BaseGame {
  constructor(title, baseGameTitle) {
    super(title);
    this.baseGameTitle = baseGameTitle;
    this.content = "";
  }

  getBaseGameName() {
    return this.baseGameName;
  }

  getFullInfo() {
    const baseInfo = super.getFullInfo();
    return {
      ...baseInfo,
      type: "Expansion",
      baseGame: this.baseGameTitle,
      expansionContent: this.content,
    };
  }

  setContent(content) {
    this.content = content;
  }
}

export class Collection {
  constructor(collectionName) {
    this.collectionName = collectionName;
    this.gameList = [];
  }

  addItem(game) {
    this.gameList.push(game);
  }

  isInCollection(gameTitle) {
    return this.gameList.some((game) => game.title === gameTitle);
  }

  countList() {
    return this.gameList.length;
  }

  countBaseGames() {
    return this.gameList.filter((game) => !(game instanceof Expansion)).length;
  }

  countExpansions() {
    return this.gameList.filter((game) => game instanceof Expansion).length;
  }

  getCollectionInfo() {
    return {
      collectionName: this.collectionName,
      totalGames: this.countList(),
      baseGames: this.countBaseGames(),
      expansions: this.countExpansions(),
      games: this.gameList.map((game) => game.getFullInfo()),
    };
  }
}

