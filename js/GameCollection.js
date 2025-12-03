import { BaseGame } from "./BaseGame.js";

export class Expansion extends BaseGame {
    constructor(title, baseGameTitle) {
        super(title);
        this.baseGameTitle = baseGameTitle;
        this.content = "";
    }

    getBaseGameName() {
        return this.baseGameTitle;
    }

    getFullInfo() {
        const baseInfo = super.getFullInfo();
        return {
            ...baseInfo,
            type: "Expansion",
            baseGame: this.baseGameTitle,
            expansionContent: this.content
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
        console.log(`🎮 Game "${game.title}" added to collection "${this.collectionName}"`);
    }

    isInCollection(gameTitle) {
        return this.gameList.some(game => game.title === gameTitle);
    }

    countList() {
        return this.gameList.length;
    }

    countBaseGames() {
        return this.gameList.filter(game => !(game instanceof Expansion)).length;
    }

    countExpansions() {
        return this.gameList.filter(game => game instanceof Expansion).length;
    }

    getCollectionInfo() {
        return {
            collectionName: this.collectionName,
            totalGames: this.countList(),
            baseGames: this.countBaseGames(),
            expansions: this.countExpansions(),
            games: this.gameList.map(game => game.getFullInfo())
        };
    }
}

// Function for demonstration (optional)
export function demonstrateGameCollection() {
    console.log("=== Game Collection Demonstration ===");
    
    const myCollection = new Collection("My Board Games");
    
    const memoryGame = new BaseGame("Memory Game");
    memoryGame.fillData(2, 4, 6, "Card", "Educational", "Family");
    memoryGame.setMyRating(8);
    memoryGame.setMyRating(9);
    
    const chess = new BaseGame("Chess");
    chess.fillData(2, 2, 8, "Strategy", "Classic");
    chess.setMyRating(10);
    
    const memoryExpansion = new Expansion("Memory Game: Advanced", "Memory Game");
    memoryExpansion.fillData(2, 6, 8, "Card", "Expansion");
    memoryExpansion.setContent("Additional cards with new symbols");
    memoryExpansion.setMyRating(7);
    
    myCollection.addItem(memoryGame);
    myCollection.addItem(chess);
    myCollection.addItem(memoryExpansion);
    
    console.log("\nCollection Info:");
    console.log(myCollection.getCollectionInfo());
}