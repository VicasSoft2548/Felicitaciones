import { initCountdown } from "./features/countdown.js";
import { initWishes } from "./features/wishes.js";
import { initControls } from "./features/controls.js";
import { initSnow } from "./effects/snow.js";
import { initCatchGame } from "./games/catch.js";
import { initMemoryGame } from "./games/memory.js";
import { initTriviaGame } from "./games/trivia.js";
import { initHangmanGame } from "./games/hangman.js";
import { initTicTacToe } from "./games/tictactoe.js";
import { initWordSearch } from "./games/wordsearch.js";

const modules = [
  ["countdown", initCountdown], ["wishes", initWishes], ["controls", initControls],
  ["snow", initSnow], ["catch", initCatchGame], ["memory", initMemoryGame],
  ["trivia", initTriviaGame], ["hangman", initHangmanGame],
  ["tictactoe", initTicTacToe], ["wordsearch", initWordSearch]
];

function boot() {
  for (const [name, init] of modules) {
    try { init(); }
    catch (error) { console.error(`No se pudo iniciar el módulo ${name}:`, error); }
  }
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot, { once: true });
else boot();
