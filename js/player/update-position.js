function updatePlayerPosition() {
  playerCharacter.style.left = `${playerX * TILE_SIZE}px`;
  playerCharacter.style.top = `${playerY * TILE_SIZE}px`;
  updateWallOcclusion();
}
