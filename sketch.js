const r = require("raylib");
const {
  gridConfig,
  getClickedBox,
  updateGrid,
  displayGrid,
} = require("./grid");
const { getClickedPosition } = require("./player");
const { removeRelatedBoxes } = require("./geometry");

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

  const gridSpec = gridConfig();

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, screen.title);
  r.SetTargetFPS(screen.fps);

  return { screen, gridSpec };
};

const update = function ({ screen, gridSpec }) {
  const position = getClickedPosition();

  if (position) {
    const box = getClickedBox(position, gridSpec);
    removeRelatedBoxes(box, gridSpec.grid);
  }
  // console.log(gridSpec.grid);

  gridSpec.grid = updateGrid(gridSpec.grid);
};

const draw = function ({ screen, gridSpec }) {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  displayGrid(gridSpec);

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
