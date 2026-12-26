function canMoveTo(x, y) {
  if (!currentMap || y < 0 || y >= currentMap.length) return false;
  if (x < 0 || x >= currentMap[y].length) return false;

  const tile = game.querySelector(`.tile[data-x="${x}"][data-y="${y}"]`);
  return Boolean(tile && tile.dataset.walkable === "true");
}
