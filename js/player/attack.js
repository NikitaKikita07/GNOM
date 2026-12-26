function PlayerAttack(target) {
    if (!target || typeof target.takeDamage !== 'function') {
      console.log('Укажи врага: drowner, ghoul, wraith или witch.');
      return;
    }
    if (target.hp <= 0) {
      console.log(`Ты че. ${target.nickname} уже убит. Нападать больше не на кого.`);
      return;
    }
    target.takeDamage(this.damage);
    if (target.hp > 0) {
      target.attack(this);
      console.log("Тебя атаковали в ответ!");
    } else {
      this.addCoins(target.award);
      console.log(`Вы убили ${target.nickname} и получили ${target.award} монет!`);
    }
    updateHUD();
  }
