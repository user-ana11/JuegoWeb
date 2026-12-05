"use strict";

export class Background {
  constructor(game) { this.game = game; this.offset = 0; }
  update(delta) { this.offset = (this.offset + this.game.speed * .18 * (delta / 16.67)) % 900; }
  draw(ctx) {
    const g = ctx.createLinearGradient(0, 0, 0, 520); g.addColorStop(0, "#56baf2"); g.addColorStop(1, "#b7e9ef");
    ctx.fillStyle = g; ctx.fillRect(0, 0, 900, 520);
    ctx.fillStyle = "#fff";
    for (let i = 0; i < 5; i++) { let x = ((i * 230 - this.offset * .4) % 1050 + 1050) % 1050 - 70; ctx.beginPath(); ctx.arc(x, 85 + (i % 2) * 35, 25, 0, 7); ctx.arc(x + 25, 80 + (i % 2) * 35, 32, 0, 7); ctx.arc(x + 55, 90 + (i % 2) * 35, 22, 0, 7); ctx.fill(); }
    // Distant rock and sea
    ctx.fillStyle = "#438fba"; ctx.beginPath(); ctx.moveTo(420, 330); ctx.lineTo(510, 210); ctx.lineTo(560, 160); ctx.lineTo(630, 245); ctx.lineTo(735, 290); ctx.lineTo(900, 320); ctx.lineTo(900, 430); ctx.lineTo(420, 430); ctx.fill();
    ctx.fillStyle = "#277fc2"; ctx.fillRect(0, 340, 900, 115);
    ctx.strokeStyle = "#8ed9f0"; ctx.lineWidth = 3;
    for (let i = 0; i < 7; i++) { let x = ((i * 160 - this.offset) % 1000 + 1000) % 1000; ctx.beginPath(); ctx.moveTo(x, 375 + (i % 3) * 17); ctx.lineTo(x + 75, 375 + (i % 3) * 17); ctx.stroke(); }
    
    ctx.fillStyle = "#d7a58a"; ctx.fillRect(0, 455, 900, 65);
    ctx.fillStyle = "#9b6d62"; ctx.fillRect(0, 466, 900, 54);
    ctx.strokeStyle = "#e8c4a5"; ctx.lineWidth = 3;
    for (let x = 0; x < 900; x += 55) { ctx.strokeRect(x, 466, 55, 54); }
    ctx.fillStyle = "#fff"; ctx.font = "bold 17px system-ui"; ctx.fillText("ALGECIRAS → TARIFA", 18, 445);
  }
}
