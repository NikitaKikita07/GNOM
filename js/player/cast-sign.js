function PlayerCastSign(signName, target) {
    const signs = ['igni', 'quen', 'axii', 'aard'];
    if (!signs.includes(signName)) {
      console.log(`Нет такого знака! Доступны: "igni", "quen", "axii", "aard"`);
      return;
    }
    if (this.stamina < 10) {
      console.log("Не хватает стамины для знака! Нужно 10 энергии.");
      return;
    }
    if (signName !== 'quen' && (!target || target.hp <= 0)) {
      console.log('Укажи живого врага.');
      return;
    }

    this.stamina -= 10;

    const effects = { igni: castIgni, quen: castQuen, axii: castAxii, aard: castAard };
    effects[signName].call(this, target);
    updateHUD();
    resolveEnemyAction();
  }
