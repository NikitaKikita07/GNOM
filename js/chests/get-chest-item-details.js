function getChestItemDetails(item) {
  if (item.id === "coins") {
    return { name: `${chestText("Монеты", "Coins")} ×${item.amount}`, description: `${item.amount} ${chestText("монет", "coins")}`, icon: "₵" };
  }
  if (item.id === "apple") {
    return { name: chestText("Яблоко", "Apple"), description: chestText("Восстанавливает до 15 HP", "Restores up to 15 HP"), icon: "🍎" };
  }
  if (item.id === "stamina") {
    return { name: chestText("Запас энергии", "Energy Boost"), description: chestText("+25 к текущей и максимальной энергии", "+25 current and maximum energy"), icon: "⚡" };
  }
  if (item.id === "damage") {
    return { name: chestText("Сила удара", "Strength Boost"), description: chestText("+5 к силе удара", "+5 attack damage"), icon: "✦" };
  }
  if (item.id === "electro-sword") {
    return { name: chestText("Электромеч", "Electro Sword"), description: chestText("Электрическое оружие", "Electric weapon"), icon: "⚔" };
  }
  if (item.id === "stored") {
    const itemName = typeof localizeItemName === "function" ? localizeItemName(item.item) : item.item.name;
    const itemDescription = typeof localizeItemDescription === "function" ? localizeItemDescription(item.item) : item.item.desc;
    return {
      name: itemName,
      description: itemDescription || itemName,
      icon: itemName.charAt(0).toUpperCase()
    };
  }
  return { name: chestText("Живучесть", "Vitality"), description: chestText("+25 к текущему и максимальному HP", "+25 current and maximum HP"), icon: "♥" };
}
