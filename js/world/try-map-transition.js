function tryMapTransition(newX, newY) {
  if (!currentMapData?.points?.exit || !currentMapData?.transitions) return false;

  const exit = currentMapData.points.exit;
  const isStandingOnExit = playerX === exit.x && playerY === exit.y;
  const isMovingOutside =
    newX < 0 ||
    newY < 0 ||
    newY >= currentMap.length ||
    newX >= (currentMap[newY]?.length ?? 0);

  if (isStandingOnExit && isMovingOutside) {
    const livingEnemies = getMapEnemies().filter(enemy =>
      !Number.isFinite(enemy.hp) || enemy.hp > 0
    );
    if (livingEnemies.length > 0) {
      console.log(gameText(
        "Сначала победи всех врагов на карте.",
        "Defeat all enemies on this map before leaving."
      ));
      return true;
    }

    changeMap(currentMapData.transitions);
    return true;
  }

  return false;
}
