function updateHUD() {
  const hp = Math.max(0, Math.min(player.hp, player.maxHp));
  const stamina = Math.max(0, Math.min(player.stamina, player.maxstamina));

  document.querySelector('#healthFill').style.width = `${hp / player.maxHp * 100}%`;
  document.querySelector('#healthText').textContent = `${Math.ceil(hp)} / ${player.maxHp}`;

  document.querySelector('#energyFill').style.width = `${stamina / player.maxstamina * 100}%`;
  document.querySelector('#energyText').textContent = `${stamina} / ${player.maxstamina}`;

  document.querySelector('#damageText').textContent = player.damage;
  document.querySelector('#defenseText').textContent = player.def;
  document.querySelector('#moneyText').textContent = player.money;
}
