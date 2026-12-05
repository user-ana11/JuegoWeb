"use strict";

import { InputHandler } from "./InputHandler.js";
import { Player } from "../types/Player.js";
import { Truck } from "../types/Truck.js";
import { Shrimp } from "../types/Shrimp.js";
import { Background } from "../types/Background.js";
import { AudioManager } from "./AudioManager.js";

export class Game {
  constructor(canvas) {
    this.canvas = canvas; this.ctx = canvas.getContext("2d");
    this.width = canvas.width; this.height = canvas.height;
    this.duration = 180000; this.elapsed = 0; this.score = 0; this.speed = 2.8;
    this.state = "ready"; this.lastTime = 0; this.spawnTimer = 0;
    this.player = new Player(this); this.trucks = []; this.shrimps = [];
    this.background = new Background(this); this.input = new InputHandler(canvas, this);
    this.audio = new AudioManager();
    this.overlay = document.getElementById("overlay");
    this.panelTitle = document.getElementById("panelTitle");
    this.panelText = document.getElementById("panelText");
    document.getElementById("startButton").addEventListener("click", () => this.start());
    this.loop = this.loop.bind(this); requestAnimationFrame(this.loop);
  }
  start() {
    this.elapsed = 0; this.score = 0; this.speed = 2.8; this.spawnTimer = 0;
    this.player = new Player(this); this.trucks = []; this.shrimps = [];
    this.state = "playing"; this.overlay.style.display = "none"; this.lastTime = performance.now();
    this.audio.startBackground();
  }
  end(won) {
    if (this.state !== "playing") return;
    this.state = won ? "won" : "lost";
    if (won) this.audio.playVictory();
    else this.audio.playLoss();
    this.overlay.style.display = "flex";
    this.panelTitle.textContent = won ? "¡VICTORIA! 🏆" : "¡FIN DE LA PARTIDA!";
    this.panelText.textContent = won
      ? `¡Has sobrevivido los 3 minutos! Has atrapado ${this.score} gambas.`
      : `El gato ha chocado. Has atrapado ${this.score} gambas. ¡Inténtalo otra vez!`;
    document.getElementById("startButton").textContent = "VOLVER A JUGAR";
  }
  spawn() {
    const gapSize = Math.max(150, 190 - Math.floor(this.elapsed / 30000) * 7);
    const gapY = 130 + Math.random() * 210;
    this.trucks.push(new Truck(this, 940, gapY, gapSize));
    const shrimpY = gapY + (Math.random() - .5) * gapSize * .48;
    this.shrimps.push(new Shrimp(this, 855, Math.max(65, Math.min(410, shrimpY))));
  }
  update(delta) {
    if (this.state !== "playing") return;
    this.elapsed += delta;
    this.speed = 2.8 + Math.min(1.5, this.elapsed / 90000);
    this.background.update(delta); this.player.update(delta);
    this.spawnTimer += delta;
    const spawnEvery = Math.max(1150, 1650 - this.elapsed / 220);
    if (this.spawnTimer > spawnEvery) { this.spawn(); this.spawnTimer = 0; }
    for (const truck of this.trucks) { truck.update(delta); if (truck.collides(this.player)) this.end(false); }
    this.trucks = this.trucks.filter(t => t.x > -110);
    for (const shrimp of this.shrimps) {
      shrimp.update(delta);
      if (!shrimp.collected && shrimp.collect(this.player)) {
        shrimp.collected = true;
        this.score++;
        this.audio.playShrimp();
      }
    }
    this.shrimps = this.shrimps.filter(s => s.x > -30 && !s.collected);
    if (this.elapsed >= this.duration) this.end(true);
  }
  drawHud(ctx) {
    ctx.fillStyle = "#13243a"; ctx.globalAlpha = .86; ctx.fillRect(15, 14, 220, 64); ctx.fillRect(665, 14, 220, 64); ctx.globalAlpha = 1;
    ctx.fillStyle = "#fff"; ctx.font = "bold 23px system-ui"; ctx.fillText(`GAMBAS: ${this.score}`, 28, 54);
    const remaining = Math.max(0, Math.ceil((this.duration - this.elapsed) / 1000));
    const minutes = Math.floor(remaining / 60), seconds = remaining % 60;
    ctx.fillText(`TIEMPO: ${minutes}:${String(seconds).padStart(2, "0")}`, 680, 54);
    ctx.fillStyle = "#16334a"; ctx.fillRect(250, 25, 390, 15);
    ctx.fillStyle = "#ffbd4a"; ctx.fillRect(250, 25, 390 * Math.min(1, this.elapsed / this.duration), 15);
  }
  render() {
    this.background.draw(this.ctx);
    for (const shrimp of this.shrimps) shrimp.draw(this.ctx);
    for (const truck of this.trucks) truck.draw(this.ctx);
    this.player.draw(this.ctx); this.drawHud(this.ctx);
    if (this.state === "ready") {
      this.ctx.fillStyle = "#10243b"; this.ctx.globalAlpha = .78; this.ctx.fillRect(250, 205, 400, 90); this.ctx.globalAlpha = 1;
      this.ctx.fillStyle = "#fff"; this.ctx.textAlign = "center"; this.ctx.font = "bold 26px system-ui"; this.ctx.fillText("¡RECOGE LAS GAMBAS!", 450, 242);
      this.ctx.font = "16px system-ui"; this.ctx.fillText("ESQUIVA LOS CAMIONES", 450, 271); this.ctx.textAlign = "left";
    }
  }
  loop(timestamp) {
    const delta = this.lastTime ? Math.min(timestamp - this.lastTime, 40) : 16.67;
    this.lastTime = timestamp;
    this.update(delta); this.render();
    requestAnimationFrame(this.loop);
  }
}
