const Lastochka = {
  name: "Lastochka",
  use(target) {
    target.hp = target.maxHp;
    console.log(`${target.nickname} выпил Ласточку и полностью восстановил здоровье! (${target.hp}/${target.maxHp})`);
  }
};
