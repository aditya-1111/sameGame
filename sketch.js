const r = require("raylib");
const {
  gridConfig: createGrid,
  getClickedBox,
  updateGrid,
  displayGrid,
} = require("./grid");
const { getClickedPosition } = require("./player");
const { removeRelatedBoxes } = require("./geometry");
const { isGameOver, drawGameOver } = require("./game");

const running = function () {
  return !r.WindowShouldClose();
};

const setup = function () {
  const screen = {
    width: 900,
    height: 900,
    title: "Same Game",
    fps: 50,
  };

  const gameState = {
    isGameOver: false,
  };

  const gridSpec = createGrid();

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, screen.title);
  r.SetTargetFPS(screen.fps);

  return { screen, gridSpec, gameState };
};

const update = function ({ gridSpec, gameState }) {
  gameState.isGameOver = isGameOver(gridSpec.grid);

  if (gameState.isGameOver) {
    return;
  }

  const position = getClickedPosition();

  if (position) {
    const box = getClickedBox(position, gridSpec);
    removeRelatedBoxes(box, gridSpec.grid);
  }

  gridSpec.grid = updateGrid(gridSpec.grid);
};

const draw = function ({ gridSpec, screen, gameState }) {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  displayGrid(gridSpec);

  if (gameState.isGameOver) {
    drawGameOver(screen);
  }

  r.EndDrawing();
};

const teardown = function () {
  r.CloseWindow();
};

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
