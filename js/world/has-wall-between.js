function hasWallBetween(x0, y0, x1, y1) {
  let x = x0;
  let y = y0;
  const dx = Math.abs(x1 - x0);
  const dy = Math.abs(y1 - y0);
  const stepX = x0 < x1 ? 1 : -1;
  const stepY = y0 < y1 ? 1 : -1;
  let error = dx - dy;

  while (x !== x1 || y !== y1) {
    const doubledError = error * 2;
    if (doubledError > -dy) {
      error -= dy;
      x += stepX;
    }
    if (doubledError < dx) {
      error += dx;
      y += stepY;
    }

    if (x === x1 && y === y1) break;
    if (game.querySelector(`.tile[data-x="${x}"][data-y="${y}"].wall`)) return true;
  }
  return false;
}
