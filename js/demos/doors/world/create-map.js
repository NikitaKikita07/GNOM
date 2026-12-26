function createMap(map){
    game.style.gridTemplateColumns = `repeat(${map[0].length}, ${TILE_SIZE}px)`;
    game.style.gridTemplateRows = `repeat(${map.length}, ${TILE_SIZE}px)`;

    for(let y = 0; y < map.length; y++){
        for(let x = 0; x < map[y].length; x++){
            const tile = document.createElement("div");
            const type = tileTypes[map[y][x]];
            tile.classList.add("tile", type.className);
            tile.dataset.x = x;
            tile.dataset.y = y;
            tile.dataset.walkable = type.walkable;
            game.appendChild(tile);
        }
    }
}
