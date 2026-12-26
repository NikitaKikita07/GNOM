function changeMap(transition) {
  const targetMap = mapsData?.maps?.find(mapData =>
    mapData.id === transition.target
  );

  if (!targetMap) {
    console.error(`Не найдена карта с id: ${transition.target}`);
    return false;
  }

  if (!transition.to || typeof transition.to.x !== "number" || typeof transition.to.y !== "number") {
    console.error("В maps.json неправильно указана точка перехода:", transition);
    return false;
  }

  if (!player.move()) return false;

  currentMapData = targetMap;
  currentMap = targetMap.map;
  playerX = transition.to.x;
  playerY = transition.to.y;

  createMap(currentMap);
  updatePlayerPosition();
  console.log(`🚪 Вы перешли на карту «${targetMap.name || targetMap.id}»!`);
  return true;
}
