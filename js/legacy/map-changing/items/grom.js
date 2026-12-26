const Grom = {
  name: "Grom",
  use(target) {
    target.damage += 15;
    console.log(`${target.nickname} выпил Гром! Урон увеличен на 15. Текущий урон: ${target.damage}`);
  }
};
