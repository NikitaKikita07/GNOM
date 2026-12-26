function closeChestUI() {
  if (!chestModal.classList.contains("open")) return;
  const chest = activeChestElement;
  const isUniqueChest = activeChestData?.type === "unique";
  window.gameSounds?.play("chest-close");
  clearTimeout(chestAnimationTimer);
  if (isUniqueChest && chest) {
    clearTimeout(chestCloseFrameTimer1);
    clearTimeout(chestCloseFrameTimer2);
    chest.classList.add("chest-frame-1", "chest-frame-2");
    chestCloseFrameTimer1 = setTimeout(() => {
      chest.classList.remove("chest-frame-2");
    }, 120);
    chestCloseFrameTimer2 = setTimeout(() => {
      chest.classList.remove("chest-frame-1");
    }, 240);
  }
  chestModal.classList.remove("open");
  chestModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("chest-ui-open");
  activeChestData = null;
  activeChestElement = null;
  activeChestTile = null;
  resolveEnemyAction();
}
