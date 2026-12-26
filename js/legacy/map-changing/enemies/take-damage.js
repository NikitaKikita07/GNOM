Enemy.prototype.takeDamage = function(damage) {
    this.hp = Math.max(
      0,
      this.hp - Math.max(0, damage - (damage / 100 * this.def))
    );
    if (this.hp <= 0) {
      this.hp = 0;
      this.lootable = true;
    }
    console.log(`${this.nickname}: ${Math.ceil(this.hp)}/${this.maxHp} HP`);
    updateHUD();
  };
