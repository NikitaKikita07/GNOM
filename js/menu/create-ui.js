const gameMenu = document.createElement("div");

gameMenu.id = "gameMenu";

gameMenu.className = "game-menu";

gameMenu.setAttribute("aria-hidden", "true");

gameMenu.innerHTML = `
  <section class="game-menu-card" role="dialog" aria-modal="true" aria-labelledby="menuTitle">
    <h1 id="menuTitle">ПАУЗА</h1>
    <div id="menuMainView" class="game-menu-actions">
      <button id="continueButton" type="button">Продолжить игру</button>
      <button id="saveButton" type="button">Сохранение игры</button>
      <button id="settingsButton" type="button">Настройки</button>
      <button id="languageButton" type="button">Язык: Русский</button>
      <p id="saveMessage" aria-live="polite"></p>
    </div>
    <div id="menuSettingsView" class="game-menu-actions" hidden>
      <p id="settingsMessage">Настройки пока не добавлены.</p>
      <button id="settingsBackButton" type="button">Назад</button>
    </div>
  </section>
`;

document.body.appendChild(gameMenu);
