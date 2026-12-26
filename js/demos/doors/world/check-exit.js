function checkExit() {
    const tile = document.querySelector(
        `.tile[data-x="${playerX}"][data-y="${playerY}"]`
    );

    if (tile && map[playerY][playerX] === "E") {
        isOutsideMap = true;
        exitMenu.style.display = "flex";
    }
}
