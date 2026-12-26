function getChestDataAt(x, y) {
  return currentMapData?.entities?.chests?.find(chest =>
    chest.x === x && chest.y === y
  );
}
