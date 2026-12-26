function createMap(selectedMap) {
  game.innerHTML = "";

  const maxWidth = Math.max(...selectedMap.map(row => row.length));
  game.style.gridTemplateColumns = `repeat(${maxWidth}, ${TILE_SIZE}px)`;
  game.style.gridTemplateRows = `repeat(${selectedMap.length}, ${TILE_SIZE}px)`;

  selectedMap.forEach((row, y) => {
    for (let x = 0; x < maxWidth; x++) {
      const symbol = row[x] || "#";
      const objectType = objectTypes[symbol];
      const tile = document.createElement("div");
      const type = tileTypes[symbol] || tileTypes["#"];

      tile.classList.add("tile", objectType ? "grass" : type.className);
      tile.dataset.x = x;
      tile.dataset.y = y;
      tile.dataset.walkable = String(objectType ? true : type.walkable);

      if (objectType) {
        const chestData = symbol === "C" || symbol === "U" ? getChestDataAt(x, y) : null;
        const chestWasCollected = chestData?.collected === true;

        if (!chestWasCollected) {
          tile.dataset.type = objectType;
          const object = document.createElement("div");
          object.classList.add("object", objectType);
          tile.appendChild(object);
        }
      }

      game.appendChild(tile);
    }
  });

  renderMapEnemies();
  game.appendChild(playerCharacter);
}
