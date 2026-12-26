const Witcher_Jacket = {
  name: "Witcher Jacket",
  use(target) {
    target.def += 50;
    console.log(`Защита ${target.nickname} увеличена на 50! Теперь защита: ${target.def}`);
  }
};
