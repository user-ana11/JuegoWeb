"use strict";

export class Shrimp {
  constructor(game, x, y) { this.game = game; this.x = x; this.y = y; this.radius = 14; this.collected = false; this.phase = Math.random() * 6; }
  update(delta) { this.x -= this.game.speed * (delta / 16.67); this.phase += delta * .006; }
  draw(ctx) {
    ctx.save(); ctx.translate(this.x, this.y + Math.sin(this.phase) * 4);
    ctx.font = "29px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("🦐", 0, 0); ctx.restore();
  }
  collect(player) {
    const dx = this.x - player.x, dy = this.y - player.y;
    if (Math.hypot(dx, dy) < this.radius + player.radius) { this.collected = true; return true; }
    return false;
  }
}
