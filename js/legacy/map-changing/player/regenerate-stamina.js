setInterval(() => {
  if (player.stamina < player.maxstamina) {
    player.stamina = Math.min(player.maxstamina, player.stamina + 1);
    updateHUD();
  }
}, 1000);
