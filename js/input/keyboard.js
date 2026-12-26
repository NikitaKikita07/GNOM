document.addEventListener("keydown", event => {
  // event.code follows the physical key position, regardless of input language.
  const key = event.code?.startsWith("Key") ? event.code.slice(3).toLowerCase() : event.key.toLowerCase();
  if (document.getElementById("chestModal")?.classList.contains("open")) {
    if (key === "r" && !event.repeat) {
      event.preventDefault();
      closeChestUI();
    }
    return;
  }
  if (document.getElementById("gameMenu")?.classList.contains("open")) return;
  let newX = playerX;
  let newY = playerY;

  if (key === "r") {
    if (event.repeat) return;
    event.preventDefault();

    interactWithChest();
    return;
  }

  if (key === "f") {
   pickUpApple();
   return;
 }

  if (key === "j") {
    if (event.repeat) return;
    event.preventDefault();
    attackNearestMapEnemy();
    return;
  }
  
  if (event.key === "ArrowUp" || key === "w") newY--;
  else if (event.key === "ArrowDown" || key === "s") newY++;
  else if (event.key === "ArrowLeft" || key === "a") newX--;
  else if (event.key === "ArrowRight" || key === "d") newX++;
  else return;


  event.preventDefault();

  walkTo(newX, newY);
});
