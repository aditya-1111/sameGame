const hasNeighbours = (position, grid) => {
  const directions = [
    [1, 0],
    [0, 1],
    [-1, 0],
    [0, -1],
  ];

  for (const [row, col] of directions) {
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

const removeMatchedNeighbours = (position, grid) => {
  const number = grid[position.x][position.y];

  for (let row = grid.length - 1; row >= 0; row--) {
    for (let col = grid[row].length - 1; col >= 0; col--) {
      if (grid[row][col] === number) {
        grid[row].splice(col, 1);
      }
    }
  }
};

const checkNeightbours = (position, grid, number) => {
  const directions = [
    [1, 0],
    [0, 1],
    [-1, 0],
    [0, -1],
  ];

  for (const [row, col] of directions) {
    const x = position.x + row;
    const y = position.y + col;

    if (x < 0 || y < 0 || x >= grid.length || y >= grid[x].length) {
      continue;
    }

    if (grid[x][y] === number) {
      floodFill({ x, y }, grid, number);
    }
  }
};

const floodFill = (position, grid, number) => {
  if (grid[position.x][position.y] === number) {
    grid[position.x][position.y] = -1;
    checkNeightbours(position, grid, number);
  }

  return;
};

const removeRelatedBoxes = (position, grid) => {
  const number = grid[position.x][position.y];

  floodFill(position, grid, number);
  removeMatchedNeighbours(position, grid);
};

module.exports = {
  removeRelatedBoxes,
  hasNeighbours,
};
