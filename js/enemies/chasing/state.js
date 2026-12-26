function getMapEnemies() {
  if (!Array.isArray(currentMapData?.entities?.enemies)) return [];
  return currentMapData.entities.enemies;
}

function isMapEnemyAt(x, y) {
  return getMapEnemies().some(enemy => enemy.x === x && enemy.y === y);
}
