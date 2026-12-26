document.getElementById("continueButton").addEventListener("click", closeGameMenu);

document.getElementById("saveButton").addEventListener("click", saveFromMenu);

document.getElementById("settingsButton").addEventListener("click", openSettings);

document.getElementById("settingsBackButton").addEventListener("click", closeSettings);

document.getElementById("languageButton").addEventListener("click", toggleLanguage);

document.addEventListener("keydown", event => {
  if (event.key !== "Escape" || chestModal.classList.contains("open")) return;
  event.preventDefault();
  if (!gameMenu.classList.contains("open")) {
    openGameMenu();
  } else if (!document.getElementById("menuSettingsView").hidden) {
    document.getElementById("menuMainView").hidden = false;
    document.getElementById("menuSettingsView").hidden = true;
  } else {
    closeGameMenu();
  }
});

document.addEventListener("game:mapsloaded", () => {
  if (restoreGame()) console.log(gameText("Сохранение загружено.", "Saved game loaded."));
  applyGameLanguage();
});

applyGameLanguage();
