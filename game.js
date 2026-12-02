const r = require("raylib");

const DIRECTIONS = [
  [1, 0],
  [0, 1],
  [-1, 0],
  [0, -1],
];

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

const hasNeighbours = (position, grid) => {
  for (const [row, col] of DIRECTIONS) {
    const x = position.x + row;
    const y = position.y + col;

    if (x < 0 || y < 0 || x >= grid.length || y >= grid[x].length) {
      continue;
    }

    if (grid[x][y] === grid[position.x][position.y]) {
      return true;
    }
  }

  return false;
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
