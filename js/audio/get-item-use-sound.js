function getItemUseSound(item) {
  if (item.id === "electro-sword") return "sword";
  if (["vitality", "stamina", "damage"].includes(item.id)) return "ability";
  return "use";
}
