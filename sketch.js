const r = require("raylib");
const {
  gridConfig: createGrid,
  getClickedBox,
  updateGrid,
  displayGrid,
} = require("./grid");
const { getClickedPosition } = require("./player");
const { removeRelatedBoxes, hasNeighbours } = require("./geometry");
const { isGameOver, drawGameOver } = require("./game");
const grid = require("./grid");

const running = () => {
  return !r.WindowShouldClose();
};

const setup = () => {
  const screen = {
    width: 900,
    height: 900,
    title: "Same Game",
    fps: 50,
  };

  const gameState = {
    isGameOver: false,
    score: 0,
  };

  const gridSpec = createGrid();

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, screen.title);
  r.SetTargetFPS(screen.fps);

  return { screen, gridSpec, gameState };
};

const update = ({ gridSpec, gameState }) => {
  gameState.isGameOver = isGameOver(gridSpec.grid);

  if (gameState.isGameOver) {
    return;
  }

  const position = getClickedPosition();

  if (position) {
    const box = getClickedBox(position, gridSpec);
    if (hasNeighbours(box, gridSpec.grid)) {
      removeRelatedBoxes(box, gridSpec.grid);
    }
  }

  gridSpec.grid = updateGrid(gridSpec.grid);
};

const draw = ({ gridSpec, screen, gameState }) => {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  displayGrid(gridSpec);

  if (gameState.isGameOver) {
    drawGameOver(screen);
  }

  r.EndDrawing();
};

const teardown = () => {
  r.CloseWindow();
};

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
