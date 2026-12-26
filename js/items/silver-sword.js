const Silver_Sword = {
  name: "Silver Sword",
  use(target) {
    target.damage += 25;
    console.log(`Урон ${target.nickname} увеличен на 25! Текущий урон: ${target.damage}`);
  }
};
