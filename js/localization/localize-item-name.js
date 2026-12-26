function localizeItemName(item) {
  const names = {
    apple: "Яблоко",
    vitality: "Живучесть",
    stamina: "Запас энергии",
    damage: "Сила удара",
    "electro-sword": "Электромеч"
  };
  const name = names[item?.id] || item?.name || "";
  if (gameLanguage !== "en") return name;
  const englishNames = {
    "Яблоко": "Apple",
    "Живучесть": "Vitality",
    "Запас энергии": "Energy Boost",
    "Сила удара": "Strength Boost",
    "Электромеч": "Electro Sword",
    "Зелье лечения": "Healing Potion",
    "Плод жизни": "Life Fruit",
    "Ласточка": "Swallow",
    "Гром": "Thunderbolt",
    "Серебряный меч": "Silver Sword",
    "Куртка ведьмака": "Witcher Jacket"
  };
  return englishNames[name] || name;
}
