function closeGameMenu() {
  gameMenu.classList.remove("open");
  gameMenu.setAttribute("aria-hidden", "true");
  document.body.classList.remove("game-menu-open");
}
