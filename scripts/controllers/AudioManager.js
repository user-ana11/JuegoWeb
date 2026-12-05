"use strict";

export class AudioManager {
  constructor() {
    this.context = null;
    this.master = null;
    this.musicTimer = null;
    this.musicStep = 0;
    this.activeNodes = new Set();
  }

  unlock() {
    if (!this.context) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      this.context = new AudioContext();
      this.master = this.context.createGain();
      this.master.gain.value = 0.38;
      this.master.connect(this.context.destination);
    }
    if (this.context.state === "suspended") this.context.resume();
  }

  tone(frequency, start, duration, type = "square", volume = 0.12, slideTo = null) {
    if (!this.context || !this.master) return;
    const oscillator = this.context.createOscillator();
    const gain = this.context.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    if (slideTo) oscillator.frequency.exponentialRampToValueAtTime(slideTo, start + duration);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain);
    gain.connect(this.master);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.03);
    this.activeNodes.add(oscillator);
    oscillator.addEventListener("ended", () => this.activeNodes.delete(oscillator));
  }

  startBackground() {
    this.unlock();
    if (!this.context) return;
    this.stopBackground();
    this.musicStep = 0;
    const notes = [261.63, 329.63, 392.00, 329.63, 293.66, 349.23, 440.00, 349.23];
    const schedule = () => {
      if (!this.context || this.context.state === "closed") return;
      const now = this.context.currentTime;
      const frequency = notes[this.musicStep % notes.length];
      this.tone(frequency, now + 0.03, 0.42, "triangle", 0.035);
      if (this.musicStep % 2 === 0) {
        const bass = [130.81, 130.81, 146.83, 146.83][(this.musicStep / 2) % 4];
        this.tone(bass, now + 0.03, 0.68, "sine", 0.025);
      }
      this.musicStep++;
    };
    schedule();
    this.musicTimer = window.setInterval(schedule, 520);
  }

  stopBackground() {
    if (this.musicTimer) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  playShrimp() {
    this.unlock();
    if (!this.context) return;
    const now = this.context.currentTime;
    this.tone(660, now, 0.08, "square", 0.10, 880);
    this.tone(880, now + 0.09, 0.09, "square", 0.10, 1320);
  }

  playLoss() {
    this.unlock();
    if (!this.context) return;
    this.stopBackground();
    const now = this.context.currentTime;
    this.tone(220, now, 0.16, "square", 0.11, 196);
    this.tone(196, now + 0.18, 0.16, "square", 0.11, 174.61);
    this.tone(130.81, now + 0.36, 0.28, "sawtooth", 0.09, 98);
  }

  playVictory() {
    this.unlock();
    if (!this.context) return;
    this.stopBackground();
    const now = this.context.currentTime;
    const notes = [261.63, 329.63, 392.00, 523.25];
    notes.forEach((frequency, index) => {
      this.tone(frequency, now + index * 0.13, 0.22, "square", 0.11);
    });
    this.tone(523.25, now + 0.58, 0.42, "triangle", 0.14);
  }
}
