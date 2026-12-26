function checkChest(x, y) {
  const tile = game.querySelector(`.tile[data-x="${x}"][data-y="${y}"]`);
  if (!tile) return false;

  const chest = tile.querySelector(".chest, .unique-chest");
  if (!chest) return false;

  openChest(tile, chest);
  return true;
}
