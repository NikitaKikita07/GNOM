function applyGameLanguage() {
  const english = gameLanguage === "en";
  document.documentElement.lang = gameLanguage;
  document.title = english ? "Witcher Game" : "Игра Ведьмак";

  const labels = {
    health: english ? "HEALTH" : "ЗДОРОВЬЕ",
    energy: english ? "ENERGY" : "ЭНЕРГИЯ",
    damage: english ? "DAMAGE" : "УРОН",
    defense: english ? "DEFENSE" : "ЗАЩИТА",
    money: english ? "MONEY" : "ДЕНЬГИ",
    chest: english ? "Chest" : "Сундук"
  };
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const value = labels[element.dataset.i18n];
    if (value) element.textContent = value;
  });

  const setText = (id, russian, englishText) => {
    const element = document.getElementById(id);
    if (element) element.textContent = english ? englishText : russian;
  };
  setText("invTitle", "🎒 ИНВЕНТАРЬ", "🎒 INVENTORY");
  setText("chestLootHeading", "Содержимое сундука", "Chest contents");
  setText("chestInventoryHeading", "Инвентарь", "Inventory");
  setText("chestFooter", "R / К / ESC — закрыть · Нажми на предмет, чтобы переместить", "R / ESC — close · Click an item to move it");
  const closeChestButton = document.getElementById("chestCloseButton");
  if (closeChestButton) closeChestButton.setAttribute("aria-label", english ? "Close chest" : "Закрыть сундук");
  const inventoryButton = document.getElementById("invToggleBtn");
  if (inventoryButton) inventoryButton.title = english ? "Inventory (E)" : "Инвентарь (E / У)";
  const quickbar = document.getElementById("quickbar");
  if (quickbar) quickbar.setAttribute("aria-label", english ? "Quick slots: keys 1, 2 and 3" : "Быстрые слоты: клавиши 1, 2 и 3");

  document.getElementById("menuTitle").textContent = english ? "PAUSED" : "ПАУЗА";
  document.getElementById("continueButton").textContent = english ? "Continue Game" : "Продолжить игру";
  document.getElementById("saveButton").textContent = english ? "Save Game" : "Сохранение игры";
  document.getElementById("settingsButton").textContent = english ? "Settings" : "Настройки";
  document.getElementById("languageButton").textContent = english ? "Language: English" : "Язык: Русский";
  document.getElementById("settingsMessage").textContent = english ? "Settings are not available yet." : "Настройки пока не добавлены.";
  document.getElementById("settingsBackButton").textContent = english ? "Back" : "Назад";
  const saveMessage = document.getElementById("saveMessage");
  if (saveMessage.dataset.status === "saved") saveMessage.textContent = english ? "Game saved in this browser." : "Игра сохранена в этом браузере.";
  else if (saveMessage.dataset.status === "error") saveMessage.textContent = english ? "Could not save. Browser storage may be unavailable." : "Не удалось сохранить: хранилище браузера недоступно.";

  if (typeof inventory !== "undefined") inventory.render();
  if (chestModal.classList.contains("open") && typeof renderChestContents === "function") {
    document.getElementById("chestMessage").textContent = gameText(
      "Нажми предмет в сундуке, чтобы забрать, или в инвентаре, чтобы положить.",
      "Click an item in the chest to take it, or in your inventory to store it."
    );
    renderChestContents();
  }
}
