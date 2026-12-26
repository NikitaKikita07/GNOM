function saveGame() {
  if (!mapsData || !currentMapData) return false;

  const save = {
    version: 1,
    mapId: currentMapData.id,
    playerX,
    playerY,
    playerFacingX,
    playerFacingY,
    player: {
      hp: player.hp,
      maxHp: player.maxHp,
      stamina: player.stamina,
      maxstamina: player.maxstamina,
      money: player.money,
      damage: player.damage,
      def: player.def,
      hasQuen: player.hasQuen,
      nickname: player.nickname,
      equippedWeaponId: player.equippedWeapon?.id || null
    },
    inventory: {
      items: inventory.items.map(serializeItem),
      quickSlots: inventory.quickSlots.map(serializeItem),
      selectedQuickSlot: inventory.selectedQuickSlot
    },
    maps: mapsData.maps.map(mapData => ({
      id: mapData.id,
      chests: (mapData.entities?.chests || []).map(chest => ({
        id: chest.id,
        collected: Boolean(chest.collected),
        contents: Array.isArray(chest.contents) ? chest.contents.map(serializeChestContent) : null
      }))
    }))
  };

  return writeLocalValue(SAVE_KEY, JSON.stringify(save));
}
