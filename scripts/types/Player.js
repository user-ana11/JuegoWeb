"use strict";

export class Player {
  constructor(game) {
    this.game = game;
    this.x = 155; this.y = 245; this.radius = 31;
    this.velocity = 0; this.rotation = 0;
    this.image = new Image();
    this.image.src = "./resources/images/cat.png";
  }
  boost() { this.velocity = -4.6; }
  update(delta) {
    const dt = Math.min(delta / 16.67, 2);
    this.velocity += 0.22 * dt;
    if (this.game.input.isPressed()) this.velocity -= 0.11 * dt;
    this.velocity = Math.max(-5.2, Math.min(5.8, this.velocity));
    this.y += this.velocity * dt;
    this.rotation = Math.max(-0.35, Math.min(0.55, this.velocity * 0.075));
    if (this.y < 35 || this.y > this.game.height - 78) this.game.end(false);
  }
  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);
    if (this.image.complete && this.image.naturalWidth > 0) {
      const height = 84 * this.image.naturalHeight / this.image.naturalWidth;
      ctx.drawImage(this.image, -42, -height / 2, 84, height);
      ctx.restore();
      return;
    }
    // Tail
    ctx.strokeStyle = "#222"; ctx.lineWidth = 9; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-22, 5); ctx.quadraticCurveTo(-43, -10, -38, -24); ctx.stroke();
    // Body
    ctx.fillStyle = "#fff"; ctx.strokeStyle = "#25232b"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(0, 5, 27, 19, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Black patches
    ctx.fillStyle = "#25232b";
    ctx.beginPath(); ctx.ellipse(-8, -5, 12, 9, -.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(14, 10, 8, 7, .3, 0, Math.PI * 2); ctx.fill();
    // Ears and head
    ctx.beginPath(); ctx.moveTo(8, -14); ctx.lineTo(12, -35); ctx.lineTo(27, -17); ctx.closePath(); ctx.fillStyle = "#fff"; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-17, -15); ctx.lineTo(-21, -34); ctx.lineTo(-3, -22); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(1, -15, 22, 0, Math.PI * 2); ctx.fillStyle = "#fff"; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(-10, -22, 9, 0, Math.PI * 2); ctx.fillStyle = "#25232b"; ctx.fill();
    // Face
    ctx.fillStyle = "#171923"; ctx.beginPath(); ctx.arc(9, -17, 2.8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(-5, -17, 2.8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#f28a9b"; ctx.beginPath(); ctx.arc(2, -11, 3, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#25232b"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(2, -8); ctx.quadraticCurveTo(7, -3, 12, -8); ctx.stroke();
    ctx.restore();
  }
}
