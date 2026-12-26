document.addEventListener("keydown", event => {
  const key = event.code?.startsWith("Key") ? event.code.slice(3).toLowerCase() : event.key.toLowerCase();
  let newX = playerX;
  let newY = playerY;

  if (event.key === "ArrowUp" || key === "w") newY--;
  else if (event.key === "ArrowDown" || key === "s") newY++;
  else if (event.key === "ArrowLeft" || key === "a") newX--;
  else if (event.key === "ArrowRight" || key === "d") newX++;
  else return;

  event.preventDefault();

  // ПЕРЕХОД С КАРТЫ 1 НА КАРТУ 2 (Выход вправо на 2-й строке)
  if (
    currentMap === map &&
    playerY === 2 &&
    playerX === map[2].length - 1 &&
    newX === playerX + 1
  ) {
    if (!player.move()) return;
    currentMap = map2;
    playerX = 1;
    playerY = 1;
    createMap(currentMap);
    updatePlayerPosition();
    console.log("🚪 Вы перешли на вторую карту!");
    return;
  }

  // ВОЗВРАЩЕНИЕ С КАРТЫ 2 НА КАРТУ 1 (Выход влево на 1-й строке)
  if (
    currentMap === map2 &&
    playerY === 1 &&
    playerX === 0 &&
    newX === playerX - 1
  ) {
    if (!player.move()) return;
    currentMap = map;
    playerX = map[2].length - 1;
    playerY = 2;
    createMap(currentMap);
    updatePlayerPosition();
    console.log("🚪 Вы вернулись на первую карту!");
    return;
  }
  // ПЕРЕХІД З КАРТИ 2 НА КАРТУ 3 (вихід вправо на 8-й рядку)
if (
  currentMap === map2 &&
  playerY === 8 &&
  playerX === map2[8].length - 1 &&
  newX === playerX + 1
) {
  if (!player.move()) return;

  currentMap = map3;
  playerX = 1;
  playerY = 1;

  createMap(currentMap);
  updatePlayerPosition();

  console.log("🚪 Вы перешли на третью карту!");
  return;
}

// ВОЗВРАЩЕНИЕ С КАРТЫ 3 НА КАРТУ 2 (выход влево на 2-й строке)
if (
  currentMap === map3 &&
  playerY === 1 &&
  playerX === 0 &&
  newX === playerX - 1
) {
  if (!player.move()) return;

  currentMap = map2;
  playerX = map2[8].length - 2;
  playerY = 8;

  createMap(currentMap);
  updatePlayerPosition();

  console.log("🚪 Вы вернулись на вторую карту!");
  return;
}


// ПЕРЕХОД С КАРТЫ 3 НА КАРТУ 4
if (
  currentMap === map3 &&
  playerY === 0 &&
  playerX === 11 &&
  newX === 12
) {
  if (!player.move()) return;

  currentMap = map4;
  playerX = 9;
  playerY = 9;

  createMap(currentMap);
  updatePlayerPosition();
  return;
}

// ВОЗВРАЩЕНИЕ С КАРТЫ 4 НА КАРТУ 3
if (
  currentMap === map4 &&
  playerX === 9 &&
  playerY === 9 &&
  newY === 10
) {
  if (!player.move()) return;

  currentMap = map3;
  playerX = 11;
  playerY = 0;

  createMap(currentMap);
  updatePlayerPosition();
  return;
}





















  // ОБЫЧНОЕ ДВИЖЕНИЕ
  if (canMoveTo(newX, newY)) {
    if (!player.move()) return;
    playerX = newX;
    playerY = newY;
    updatePlayerPosition();
  }
});
