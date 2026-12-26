const Life_Fruit = {
  name: "Life Fruit",
  use(target) {
    target.maxHp += 50;
    target.hp = Math.min(target.maxHp, target.hp + 50);
    console.log(`Максимальное HP ${target.nickname} увеличено на 50! Теперь maxHp: ${target.maxHp}`);
  }
};
