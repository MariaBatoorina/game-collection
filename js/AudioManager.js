export class AudioManager {
  constructor() {
    this.sounds = {
      flip: new Audio("sounds/flip.mp3"),
      click: new Audio("sounds/click.mp3"),
      win: new Audio("sounds/win.mp3"),
      match: new Audio("sounds/match.mp3"),
    };

    this.volume = 0.3;
    this.setVolume(this.volume);
    this.preloadSounds();
  }

  preloadSounds() {
    Object.values(this.sounds).forEach((sound) => {
      sound.load();
    });
  }

  setVolume(level) {
    this.volume = Math.max(0, Math.min(1, level));
    Object.values(this.sounds).forEach((sound) => {
      sound.volume = this.volume;
    });
  }

  play(soundName) {
    if (this.sounds[soundName]) {
      const sound = this.sounds[soundName].cloneNode();
      sound.volume = this.volume;
      sound.play().catch((e) => {
        console.log("Audio play failed:", e);
      });
    }
  }

  playFlip() {
    this.play("flip");
  }

  playClick() {
    this.play("click");
  }

  playWin() {
    this.play("win");
  }

  playMatch() {
    this.play("match");
  }

  toggleMute() {
    this.setVolume(this.volume === 0 ? 0.3 : 0);
    return this.volume > 0;
  }
}
