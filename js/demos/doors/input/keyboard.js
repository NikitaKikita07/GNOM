document.addEventListener("keydown", (event) => {
    if(isOutsideMap) return;

    let newX = playerX;
    let newY = playerY;
    const key = event.code?.startsWith("Key") ? event.code.slice(3).toLowerCase() : event.key.toLowerCase();

    if(event.key === "ArrowUp" || key === "w") newY--;
    else if(event.key === "ArrowDown" || key === "s") newY++;
    else if(event.key === "ArrowLeft" || key === "a") newX--;
    else if(event.key === "ArrowRight" || key === "d") newX++;
    else return;

    event.preventDefault();

    if(canMoveTo(newX, newY)){
        if(player.move()){
            playerX = newX;
            playerY = newY;
            updatePlayerPosition();
            checkExit();
        }
    }
});
