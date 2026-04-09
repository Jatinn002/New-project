import {
  GRID_SIZE,
  advanceState,
  createInitialState,
  queueDirection,
  positionsEqual,
} from "./gameLogic.js";

const TICK_MS = 140;
const KEY_TO_DIRECTION = {
  ArrowUp: "up",
  ArrowDown: "down",
  ArrowLeft: "left",
  ArrowRight: "right",
  w: "up",
  W: "up",
  s: "down",
  S: "down",
  a: "left",
  A: "left",
  d: "right",
  D: "right",
};

const board = document.querySelector("#board");
const scoreValue = document.querySelector("#score");
const status = document.querySelector("#status");
const restartButton = document.querySelector("#restartButton");
const controlButtons = Array.from(document.querySelectorAll("[data-direction]"));

let state = createInitialState();
let timerId = null;

function startLoop() {
  if (timerId !== null) {
    return;
  }

  timerId = window.setInterval(() => {
    state = advanceState(state);
    render();

    if (state.isGameOver) {
      stopLoop();
    }
  }, TICK_MS);
}

function stopLoop() {
  if (timerId !== null) {
    window.clearInterval(timerId);
    timerId = null;
  }
}

function restartGame() {
  stopLoop();
  state = createInitialState();
  render();
  board.focus();
}

function updateDirection(direction) {
  const previousStarted = state.hasStarted;
  state = queueDirection(state, direction);

  if (!previousStarted && state.hasStarted && !state.isGameOver) {
    startLoop();
  }

  render();
}

function render() {
  board.style.gridTemplateColumns = `repeat(${GRID_SIZE}, 1fr)`;
  board.replaceChildren();

  for (let y = 0; y < GRID_SIZE; y += 1) {
    for (let x = 0; x < GRID_SIZE; x += 1) {
      const cell = document.createElement("div");
      cell.className = "cell";

      const isHead = positionsEqual(state.snake[0], { x, y });
      const isSnake = state.snake.some((segment) => segment.x === x && segment.y === y);
      const isFood = positionsEqual(state.food, { x, y });

      if (isSnake) {
        cell.classList.add("snake");
      }

      if (isHead) {
        cell.classList.add("head");
      }

      if (isFood) {
        cell.classList.add("food");
      }

      board.append(cell);
    }
  }

  scoreValue.textContent = String(state.score);

  if (state.isGameOver) {
    status.textContent = "Game over. Press restart to play again.";
  } else if (!state.hasStarted) {
    status.textContent = "Use arrow keys or WASD to start.";
  } else {
    status.textContent = "Collect food and avoid walls or yourself.";
  }
}

document.addEventListener("keydown", (event) => {
  const direction = KEY_TO_DIRECTION[event.key];
  if (!direction) {
    return;
  }

  event.preventDefault();
  updateDirection(direction);
});

restartButton.addEventListener("click", restartGame);
board.addEventListener("click", () => board.focus());

controlButtons.forEach((button) => {
  button.addEventListener("click", () => {
    updateDirection(button.dataset.direction);
  });
});

render();
