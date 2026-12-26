function canMoveTo(x, y) {
  if (y < 0 || y >= currentMap.length || x < 0 || x >= currentMap[y].length) return false;
  const tile = game.querySelector(`.tile[data-x="${x}"][data-y="${y}"]`);
  return tile && tile.dataset.walkable === "true";
}
