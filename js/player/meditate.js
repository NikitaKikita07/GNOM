function PlayerMeditate() {
    this.hp = this.maxHp;
    this.stamina = this.maxstamina;
    console.log("🧘 Ты почилил. Здоровье и выносливость полные!");
    updateHUD();
    resolveEnemyAction();
  }
