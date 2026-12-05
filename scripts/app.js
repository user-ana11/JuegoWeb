"use strict";

import { Game } from "./controllers/Game.js";

const gameCanvas = document.getElementById("game");
new Game(gameCanvas);
