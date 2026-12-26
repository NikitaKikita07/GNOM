function PlayerTakeDamage(damage) {
    if (this.hasQuen) {
      console.log("🛡️ Знак Квен поглотил весь урон!");
      this.hasQuen = false;
      updateHUD();
      return;
    }
    this.hp = Math.max(
      0,
      this.hp - Math.max(0, damage - (damage / 100 * this.def))
    );
    if (this.hp <= 0) {
      console.log('wasted. Нажмите "ctrl + R", чтобы начать заново.');
    }
    updateHUD();
  }
