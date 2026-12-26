document.querySelector("#returnToMap").addEventListener("click", () => {
    exitMenu.style.display = "none";
    isOutsideMap = false;
    playerX = 1;
    playerY = 1;
    updatePlayerPosition();
});
