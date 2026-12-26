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

    if (signName === "igni") {
      const signDamage = 25;
      console.log(`🔥 ${this.nickname} использовал Игни! ${target.nickname} получает ${signDamage} урона огнем.`);
      target.takeDamage(signDamage);
    } else if (signName === "quen") {
      this.hasQuen = true;
      console.log(`🛡️ ${this.nickname} наложил Знак Квен! Следующий урон будет полностью заблокирован.`);
    } else if (signName === "axii") {
      target.isStunned = true;
      console.log(`💫 ${this.nickname} применил Аксий! ${target.nickname} гипнотизирован и пропустит свой следующий ход.`);
    } else if (signName === "aard") {
      const signDamage = 15;
      console.log(`💨 ${this.nickname} сбил врага волной Аард! ${target.nickname} получает ${signDamage} урона.`);
      target.takeDamage(signDamage);
    }
    updateHUD();
  }
