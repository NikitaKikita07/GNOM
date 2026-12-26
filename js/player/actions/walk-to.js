function walkTo(newX, newY) {
  if (player.hp <= 0) return;
  // Если игрок стоит на выходе и пытается выйти за край карты — читаем переход из JSON.
  if (tryMapTransition(newX, newY)) return;

  // Попытка войти в клетку врага считается действием.
  if (isMapEnemyAt(newX, newY)) {
    if (player.move()) resolveEnemyAction();
    return;
  }

  // Удар о стену расходует энергию, но оставляет игрока на месте.
  if (!canMoveTo(newX, newY)) {
    if (currentMap[newY]?.[newX] === "#") player.move();
    return;
  }
  if (!player.move()) return;

  playerFacingX = Math.sign(newX - playerX);
  playerFacingY = Math.sign(newY - playerY);
  playerX = newX;
  playerY = newY;
  updatePlayerPosition();
  const stepTile = game.querySelector(`.tile[data-x="${playerX}"][data-y="${playerY}"]`);
  if (stepTile?.classList.contains("grass")) window.gameSounds?.play("grass-step");
  else if (stepTile?.classList.contains("stone")) window.gameSounds?.play("sand-step");
  moveMapEnemies();
  const chestHere = getChestDataAt(playerX, playerY);
  if (chestHere && !chestHere.collected) {
    console.log("Нажми R (К), чтобы открыть сундук.");
  }
}
