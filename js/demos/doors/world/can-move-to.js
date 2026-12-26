function canMoveTo(x, y){
    if(y < 0 || y >= map.length) return false;

    // Выход находится слева, напротив шестого ряда карты.
    if(x === -1 && y === 5) return true;

    if(x < 0 || x >= map[0].length) return false;

    const tile = document.querySelector(`.tile[data-x="${x}"][data-y="${y}"]`);
    return !!tile && tile.dataset.walkable === "true";
}
