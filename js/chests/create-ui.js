let activeChestData = null;

let activeChestElement = null;

let activeChestTile = null;

let chestAnimationTimer = null;

let chestCloseFrameTimer1 = null;

let chestCloseFrameTimer2 = null;

const chestModal = document.createElement("div");

chestModal.id = "chestModal";

chestModal.className = "chest-modal";

chestModal.setAttribute("aria-hidden", "true");

chestModal.innerHTML = `
  <section class="chest-window" role="dialog" aria-modal="true" aria-labelledby="chestTitle">
    <header class="chest-window-header">
      <h2 id="chestTitle" data-i18n="chest">Сундук</h2>
      <button class="chest-close" id="chestCloseButton" type="button" aria-label="Закрыть сундук">×</button>
    </header>
    <div class="chest-columns">
      <section class="chest-section">
        <h3 id="chestLootHeading">Содержимое сундука</h3>
        <div class="chest-grid" id="chestLootGrid"></div>
      </section>
      <section class="chest-section">
        <h3 id="chestInventoryHeading">Инвентарь</h3>
        <div class="chest-grid chest-player-grid" id="chestPlayerGrid"></div>
      </section>
    </div>
    <p class="chest-message" id="chestMessage">Нажми предмет в сундуке, чтобы забрать, или в инвентаре, чтобы положить.</p>
    <footer id="chestFooter">R / К / ESC — закрыть · Нажми на предмет, чтобы переместить</footer>
  </section>
`;

document.body.appendChild(chestModal);
