function createMap(map) {
    const rows = map.length;
    const columns = map[0].length;

    game.style.gridTemplateColumns =
      `repeat(${columns}, ${TILE_SIZE}px)`;

    game.style.gridTemplateRows =
      `repeat(${rows}, ${TILE_SIZE}px)`;

    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < columns; x++) {

        const symbol = map[y][x];

        let tileType = tileTypes[symbol];
        let objectType = objectTypes[symbol];

        const tile = document.createElement("div");

        if (objectType) {
          tile.classList.add("tile", "grass");

          tile.dataset.x = x;
          tile.dataset.y = y;
          tile.dataset.type = objectType;
          tile.dataset.walkable = true;

          const object = document.createElement("div");

          object.classList.add("object", objectType);

          tile.appendChild(object);
        } else {
          tile.classList.add("tile", tileType.className);

          tile.dataset.x = x;
          tile.dataset.y = y;
          tile.dataset.type = tileType.name;
          tile.dataset.walkable = tileType.walkable;
        }

        game.appendChild(tile);
      }
    }
  }
