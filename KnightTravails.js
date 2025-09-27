function knightMoves(source, destination) {
  const queues = [source];
  const visited = [toKey(source)];
  const parents = {};
  parents[toKey(source)] = null;
  let i = 0;
  while (i < queues.length) {
    let current = queues[i++];
    const getMoves = validKnightMoves(current);
    for (let move of getMoves) {
      if (visited.includes(toKey(move))) {
        continue;
      }
      queues.push(move);
      visited.push(toKey(move));
      parents[toKey(move)] = current;

      if (move[0] == destination[0] && move[1] == destination[1]) {
        return buildPath(move, parents);
      }
    }
  }
}

function buildPath(end, parents) {
  const path = [];
  let current = end;
  while (current) {
    path.push(current);
    current = parents[toKey(current)];
  }

  return path.reverse();
}

function toKey([x, y]) {
  return `${x},${y}`;
}

function validKnightMoves([x, y]) {
  const directions = [
    [x + 2, y + 1],
    [x + 2, y - 1],
    [x - 2, y + 1],
    [x - 2, y - 1],
    [x + 1, y + 2],
    [x + 1, y - 2],
    [x - 1, y + 2],
    [x - 1, y - 2],
  ];

  filtered = directions.filter(([x, y]) => x >= 0 && x < 8 && y >= 0 && y < 8);
  return filtered;
}

console.log(knightMoves([0, 0], [3, 3]));
console.log(knightMoves([3, 3], [0, 0]));
console.log(knightMoves([0, 0], [7, 7]));
