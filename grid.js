const r = require("raylib");

const generateRandomGrid = function (min, max, size) {
  const grid = [];

  for (let row = 0; row < size; row++) {
    const row = [];
    for (let col = 0; col < size; col++) {
      const element = Math.floor(Math.random() * (max - min + 1)) + min;
      row.push(element);
    }

    grid.push(row);
  }

  return grid;
};

const createGrid = function () {
  return {
    size: 14,
    grid: generateRandomGrid(0, 3, 14),
  };
};

const getPalette = function () {
  return {
    0: r.RED,
    1: r.YELLOW,
    2: r.DARKGREEN,
    3: r.ORANGE,
  };
};

const getClickedBox = function (position, gridSpec) {
  const height = r.GetScreenHeight();

  const boxSize = height / gridSpec.size;
  const x = Math.abs(Math.floor(position.x / boxSize));
  const y = Math.abs(Math.ceil(-(position.y / boxSize) + gridSpec.size - 1));

  return { x, y };
};

const updateGrid = function (grid) {
  for (let i = 0; i < grid.length; i++) {
    if (grid[i].length === 0) {
      grid.splice(i, 1);
    }
  }

  return grid;
};

const displayGrid = function (gridSpec) {
  const height = r.GetScreenHeight();
  const palette = getPalette();

  const boxSize = height / gridSpec.size;

  for (let row = 0; row < gridSpec.grid.length; row++) {
    for (let col = 0; col < gridSpec.grid[row].length; col++) {
      const shape = {
        x: row * boxSize,
        y: (gridSpec.size - (col + 1)) * boxSize,
        width: boxSize,
        height: boxSize,
      };

      r.DrawRectangleRec(shape, palette[gridSpec.grid[row][col]]);
      r.DrawRectangleLinesEx(shape, 2, r.BLACK);
    }
  }
};

module.exports = {
  gridConfig: createGrid,
  generateRandomGrid,
  getClickedBox,
  displayGrid,
  updateGrid,
};
