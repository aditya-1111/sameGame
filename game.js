const r = require("raylib");
const { hasNeighbours } = require("./geometry");

const isGameOver = (grid) => {
  return grid.every((row, rowIndex) =>
    row.every((_, col) => !hasNeighbours({ x: rowIndex, y: col }, grid)),
  );
};

const drawGameOver = (screen) => {
  const position = {
    x: screen.width / 2,
    y: screen.height / 2,
  };

  const message = "Game Over!";
  r.DrawTextEx(r.GetFontDefault(), message, position, 60, 4, r.RED);
};

module.exports = { isGameOver, drawGameOver };
