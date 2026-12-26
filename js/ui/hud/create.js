const hud = document.createElement('aside');

hud.className = 'player-hud';

hud.innerHTML = `
  <div class="stat">
    <div class="stat-heading">
      <span class="stat-icon">♥</span> <span data-i18n="health">ЗДОРОВЬЕ</span>
    </div>
    <div class="stat-bar">
      <div class="stat-fill health-fill" id="healthFill"></div>
    </div>
    <div class="stat-numbers" id="healthText">100 / 100</div>
  </div>

  <div class="stat">
    <div class="stat-heading">
      <span class="stat-icon energy-icon">⚡</span> <span data-i18n="energy">ЭНЕРГИЯ</span>
    </div>
    <div class="stat-bar">
      <div class="stat-fill energy-fill" id="energyFill"></div>
    </div>
    <div class="stat-numbers" id="energyText">100 / 100</div>
  </div>

  <div class="stat-details">
    <div class="detail-row">
      <span class="detail-icon damage-icon">⚔</span>
      <span class="detail-label" data-i18n="damage">УРОН</span>
      <span class="detail-value" id="damageText">10</span>
    </div>
    <div class="detail-row">
      <span class="detail-icon defense-icon">🛡</span>
      <span class="detail-label" data-i18n="defense">ЗАЩИТА</span>
      <span class="detail-value" id="defenseText">10</span>
    </div>
    <div class="detail-row">
      <span class="detail-icon money-icon">🪙</span>
      <span class="detail-label" data-i18n="money">ДЕНЬГИ</span>
      <span class="detail-value" id="moneyText">0</span>
    </div>
  </div>
`;

document.body.appendChild(hud);
