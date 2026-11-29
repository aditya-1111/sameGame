const calcOffset = function (outer, inner) {
  return (outer - inner) / 2;
};

const removeSameNeighbours = function (position, grid) {
  const number = grid[position.x][position.y];

  for (let row = grid.length - 1; row >= 0; row--) {
    for (let col = grid[row].length - 1; col >= 0; col--) {
      if (grid[row][col] === number) {
        grid[row].splice(col, 1);
      }
    }
  }
};

const checkNeightbours = function (position, grid, number) {
  const directions = [
    [1, 0],
    [0, 1],
    [-1, 0],
    [0, -1],
  ];

  for (const [row, col] of directions) {
    const x = position.x + row;
    const y = position.y + col;
    // console.log(x, y, position);

    if (x < 0 || y < 0 || x >= grid.length || y >= grid[x].length) {
      continue;
    }

    if (grid[x][y] === number) {
      floodFill({ x, y }, grid, number);
    }
  }
};

const floodFill = function (position, grid, number) {
  if (grid[position.x][position.y] === number) {
    grid[position.x][position.y] = 100;
    checkNeightbours(position, grid, number);
  }

  return;
};

const removeRelatedBoxes = function (position, grid) {
  const number = grid[position.x][position.y];

  floodFill(position, grid, number);
  removeSameNeighbours(position, grid);
};

module.exports = {
  calcOffset,
  removeRelatedBoxes,
};
