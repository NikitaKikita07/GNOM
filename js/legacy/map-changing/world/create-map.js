function createMap(selectedMap) {
  game.innerHTML = '';
  game.style.gridTemplateColumns = `repeat(${selectedMap[0].length}, ${TILE_SIZE}px)`;
  game.style.gridTemplateRows = `repeat(${selectedMap.length}, ${TILE_SIZE}px)`;

  selectedMap.forEach((row, y) => {
    [...row].forEach((symbol, x) => {
      const tile = document.createElement("div");
      const type = tileTypes[symbol] || tileTypes['#'];
      tile.classList.add("tile", type.className);
      tile.dataset.x = x;
      tile.dataset.y = y;
      tile.dataset.walkable = String(type.walkable);
      game.appendChild(tile);
    });
  });

  game.appendChild(playerCharacter);
}
