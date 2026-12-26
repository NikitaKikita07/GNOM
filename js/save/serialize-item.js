function serializeItem(item) {
  if (!item) return null;
  return {
    id: item.id || "custom",
    name: item.name || "Предмет",
    desc: item.desc || "",
    consumable: item.consumable !== false
  };
}
