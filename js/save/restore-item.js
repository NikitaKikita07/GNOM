function restoreItem(savedItem) {
  if (!savedItem) return null;
  if (savedItem.id === "apple") return { ...Apple_Item };
  const knownItem = typeof createChestReward === "function" ? createChestReward(savedItem.id) : null;
  if (knownItem) return knownItem;
  return {
    id: savedItem.id,
    name: savedItem.name,
    desc: savedItem.desc,
    consumable: savedItem.consumable,
    use: undefined
  };
}
