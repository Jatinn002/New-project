export const GRID_SIZE = 16;
export const INITIAL_DIRECTION = "right";
export const DIRECTION_VECTORS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

const OPPOSITES = {
  up: "down",
  down: "up",
  left: "right",
  right: "left",
};

export function createInitialState(random = Math.random, gridSize = GRID_SIZE) {
  const start = Math.floor(gridSize / 2);
  const snake = [
    { x: start, y: start },
    { x: start - 1, y: start },
    { x: start - 2, y: start },
  ];

  return {
    gridSize,
    snake,
    direction: INITIAL_DIRECTION,
    pendingDirection: INITIAL_DIRECTION,
    food: createFoodPosition(snake, gridSize, random),
    score: 0,
    isGameOver: false,
    hasStarted: false,
  };
}

export function queueDirection(state, nextDirection) {
  if (!DIRECTION_VECTORS[nextDirection]) {
    return state;
  }

  const blockedDirection = state.hasStarted ? state.direction : state.pendingDirection;
  if (OPPOSITES[blockedDirection] === nextDirection) {
    return state;
  }

  return {
    ...state,
    hasStarted: true,
    pendingDirection: nextDirection,
  };
}

export function advanceState(state, random = Math.random) {
  if (state.isGameOver) {
    return state;
  }

  const direction = state.pendingDirection;
  const movement = DIRECTION_VECTORS[direction];
  const head = state.snake[0];
  const nextHead = {
    x: head.x + movement.x,
    y: head.y + movement.y,
  };

  const grows = positionsEqual(nextHead, state.food);
  const nextSnake = grows
    ? [nextHead, ...state.snake]
    : [nextHead, ...state.snake.slice(0, -1)];

  if (hitsBoundary(nextHead, state.gridSize) || hitsSnake(nextHead, nextSnake.slice(1))) {
    return {
      ...state,
      direction,
      isGameOver: true,
      hasStarted: true,
    };
  }

  return {
    ...state,
    snake: nextSnake,
    direction,
    pendingDirection: direction,
    food: grows ? createFoodPosition(nextSnake, state.gridSize, random) : state.food,
    score: grows ? state.score + 1 : state.score,
    hasStarted: true,
  };
}

export function createFoodPosition(snake, gridSize, random = Math.random) {
  const available = [];

  for (let y = 0; y < gridSize; y += 1) {
    for (let x = 0; x < gridSize; x += 1) {
      if (!snake.some((segment) => segment.x === x && segment.y === y)) {
        available.push({ x, y });
      }
    }
  }

  if (available.length === 0) {
    return snake[0];
  }

  const index = Math.floor(random() * available.length);
  return available[index];
}

export function positionsEqual(a, b) {
  return a.x === b.x && a.y === b.y;
}

export function hitsBoundary(position, gridSize) {
  return position.x < 0 || position.y < 0 || position.x >= gridSize || position.y >= gridSize;
}

export function hitsSnake(position, snake) {
  return snake.some((segment) => positionsEqual(segment, position));
}
