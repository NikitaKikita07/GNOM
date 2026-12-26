function saveFromMenu() {
  const saved = saveGame();
  const message = document.getElementById("saveMessage");
  message.dataset.status = saved ? "saved" : "error";
  applyGameLanguage();
}
