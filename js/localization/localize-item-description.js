function localizeItemDescription(item) {
  if (gameLanguage !== "en") return item?.desc || "";
  const descriptions = {
    apple: "+15 HP",
    vitality: "+25 current and maximum HP (one use)",
    stamina: "+25 current and maximum energy (one use)",
    damage: "+5 attack damage (one use)",
    "electro-sword": "Electric weapon. Combat effects will be added later."
  };
  return descriptions[item?.id] || item?.desc || "";
}
