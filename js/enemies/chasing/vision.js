function canMapEnemySeePlayer(enemy) {
  const visionSize = Number.isInteger(enemy.visionSize) ? enemy.visionSize : 5;
  const range = Math.floor((visionSize - 1) / 2);
  const withinVisionArea =
    Math.abs(playerX - enemy.x) <= range &&
    Math.abs(playerY - enemy.y) <= range;

  return withinVisionArea && !hasWallBetween(enemy.x, enemy.y, playerX, playerY);
}
