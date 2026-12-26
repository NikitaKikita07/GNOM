function openGameMenu() {
  if (chestModal.classList.contains("open")) return;
  if (inventory.isOpen) inventory.close(false);
  document.getElementById("menuMainView").hidden = false;
  document.getElementById("menuSettingsView").hidden = true;
  gameMenu.classList.add("open");
  gameMenu.setAttribute("aria-hidden", "false");
  document.body.classList.add("game-menu-open");
}
