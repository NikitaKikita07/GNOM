function updateWallOcclusion() {
  game.querySelectorAll(".tile").forEach(tile => {
    const x = Number(tile.dataset.x);
    const y = Number(tile.dataset.y);
    tile.classList.toggle("in-shadow", hasWallBetween(playerX, playerY, x, y));
  });
}
