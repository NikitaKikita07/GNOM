function getChestContents(chestData) {
  if (!Array.isArray(chestData.contents)) {
    chestData.contents = [{ id: "coins", amount: Math.floor(Math.random() * 31) + 10 }];
    if (chestData.type !== "unique") chestData.contents.push({ id: "apple" });

    const abilityDrops = ["vitality", "stamina", "damage", "electro-sword"];
    if (Math.random() < 0.8) {
      const randomDrop = abilityDrops[Math.floor(Math.random() * abilityDrops.length)];
      chestData.contents.push({ id: randomDrop });
    }
  }
  return chestData.contents;
}
