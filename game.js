const r = require("raylib");
const { hasNeighbours } = require("./geometry");

const isGameOver = (grid) => {
  for (let x = 0; x < grid.length; x++) {
    for (let y = 0; y < grid[x].length; y++) {
      if (hasNeighbours({ x, y }, grid)) {
        return false;
      }
    }
  }

  return true;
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
