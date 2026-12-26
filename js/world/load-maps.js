async function loadMaps() {
  try {
    const response = await fetch("./maps.json");

    if (!response.ok) {
      throw new Error(`Ошибка загрузки maps.json: ${response.status}`);
    }

    mapsData = await response.json();

    if (!Array.isArray(mapsData.maps) || mapsData.maps.length === 0) {
      throw new Error("В maps.json нет массива maps или он пустой.");
    }

    const firstMap = mapsData.maps[0];
    if (!Array.isArray(firstMap.map) || !firstMap.points?.spawn) {
      throw new Error("У первой карты отсутствует map или points.spawn.");
    }

    currentMapData = firstMap;
    currentMap = firstMap.map;
    playerX = firstMap.points.spawn.x;
    playerY = firstMap.points.spawn.y;

    createMap(currentMap);
    updatePlayerPosition();
    updateHUD();
    document.dispatchEvent(new Event("game:mapsloaded"));

    console.log("✅ Карты загружены:", mapsData);
  } catch (error) {
    console.error("❌ Не удалось загрузить карты:", error);
  }
}
