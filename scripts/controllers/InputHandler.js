"use strict";

export class InputHandler {
  constructor(canvas, game) {
    this.game = game;
    this.pointerDown = false;
    canvas.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      this.pointerDown = true;
      if (this.game.state === "playing") this.game.player.boost();
    });
    window.addEventListener("pointerup", () => { this.pointerDown = false; });
    window.addEventListener("keydown", (event) => {
      if (event.code === "Space" || event.code === "ArrowUp") {
        event.preventDefault();
        this.pointerDown = true;
        if (this.game.state === "playing") this.game.player.boost();
      }
    });
    window.addEventListener("keyup", (event) => {
      if (event.code === "Space" || event.code === "ArrowUp") this.pointerDown = false;
    });
  }
  isPressed() { return this.pointerDown; }
}
