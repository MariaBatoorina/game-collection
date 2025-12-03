export class Card {
  constructor(value, id) {
    this.value = value; 
    this.id = id;
    this.isFlipped = false; 
    this.isMatched = false; 
  }

  flip() {
    this.isFlipped = !this.isFlipped; 
  }

  match() {
    this.isMatched = true; 
  }

  reset() {
    this.isFlipped = false; 
    this.isMatched = false;
  }
}