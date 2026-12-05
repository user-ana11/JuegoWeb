"use strict";

export class Truck {
  constructor(game, x, gapY, gapSize) {
    this.game = game; this.x = x; this.width = 112; this.gapY = gapY; this.gapSize = gapSize;
    this.passed = false;
  }
  update(delta) { this.x -= this.game.speed * (delta / 16.67); }
  draw(ctx) {
    const topBottom = this.gapY - this.gapSize / 2;
    const bottomTop = this.gapY + this.gapSize / 2;
    this.drawTruck(ctx, this.x, 0, topBottom, true);
    this.drawTruck(ctx, this.x, bottomTop, this.game.height - bottomTop - 62, false);
  }
  drawTruck(ctx, x, y, h, upside) {
    if (h < 30) return;
    const cabH = Math.min(54, h);
    ctx.save();

    const cargoX = x + 44;
    const cargoW = 68;
    ctx.fillStyle = "#e9edf1";
    ctx.strokeStyle = "#243047";
    ctx.lineWidth = 3;

    if (upside) {
      ctx.fillRect(cargoX, y, cargoW, h);
      ctx.strokeRect(cargoX, y, cargoW, h);

      const cabY = y;
      ctx.fillStyle = "#1676c7";
      ctx.fillRect(x, cabY, 44, cabH);
      ctx.strokeRect(x, cabY, 44, cabH);
      ctx.fillStyle = "#bdeaff";
      ctx.fillRect(x + 8, cabY + cabH - 23, 28, 15);

      ctx.fillStyle = "#202938";
      for (let i = 0; i < 2; i++) {
        ctx.beginPath();
        ctx.arc(x + 18 + i * 43, cabY + 3, 8, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      ctx.fillRect(cargoX, y, cargoW, h);
      ctx.strokeRect(cargoX, y, cargoW, h);

      const cabY = y + h - cabH;
      ctx.fillStyle = "#1676c7";
      ctx.fillRect(x, cabY, 44, cabH);
      ctx.strokeRect(x, cabY, 44, cabH);
      ctx.fillStyle = "#bdeaff";
      ctx.fillRect(x + 8, cabY + 8, 28, 15);

      ctx.fillStyle = "#202938";
      for (let i = 0; i < 2; i++) {
        ctx.beginPath();
        ctx.arc(x + 18 + i * 43, cabY + cabH - 3, 8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }
  collides(player) {
    const rectHitsPlayer = (left, top, width, height) => (
      player.x + player.radius > left &&
      player.x - player.radius < left + width &&
      player.y + player.radius > top &&
      player.y - player.radius < top + height
    );

    const topBottom = this.gapY - this.gapSize / 2;
    const bottomTop = this.gapY + this.gapSize / 2;
    const bottomHeight = this.game.height - bottomTop - 62;
    const cabHeight = 54;

    const hitsTopCab = rectHitsPlayer(this.x, 0, 44, Math.min(cabHeight, topBottom));
    const hitsTopCargo = rectHitsPlayer(this.x + 44, 0, 68, topBottom);

    const bottomCabY = bottomTop + Math.max(0, bottomHeight - cabHeight);
    const hitsBottomCab = rectHitsPlayer(
      this.x,
      bottomCabY,
      44,
      Math.min(cabHeight, bottomHeight)
    );
    const hitsBottomCargo = rectHitsPlayer(this.x + 44, bottomTop, 68, bottomHeight);

    return hitsTopCab || hitsTopCargo || hitsBottomCab || hitsBottomCargo;
  }
}
