function restoreGame() {
  const rawSave = readLocalValue(SAVE_KEY);
  if (!rawSave) return false;

  try {
    const save = JSON.parse(rawSave);
    if (save.version !== 1 || !Array.isArray(mapsData?.maps)) return false;

    (save.maps || []).forEach(savedMap => {
      const mapData = mapsData.maps.find(item => item.id === savedMap.id);
      if (!mapData) return;
      (savedMap.chests || []).forEach(savedChest => {
        const chest = mapData.entities?.chests?.find(item => item.id === savedChest.id);
        if (!chest) return;
        chest.collected = Boolean(savedChest.collected);
        chest.contents = Array.isArray(savedChest.contents)
          ? savedChest.contents.map(restoreChestContent)
          : undefined;
      });
    });

    const targetMap = mapsData.maps.find(item => item.id === save.mapId);
    if (!targetMap) return false;

    for (const key of ["hp", "maxHp", "stamina", "maxstamina", "money", "damage", "def"]) {
      if (Number.isFinite(save.player?.[key])) player[key] = save.player[key];
    }
    player.hasQuen = Boolean(save.player?.hasQuen);
    if (typeof save.player?.nickname === "string") player.nickname = save.player.nickname;

    inventory.items = (save.inventory?.items || []).map(restoreItem).filter(Boolean).slice(0, inventory.maxSlots);
    inventory.quickSlots = Array.from({ length: 3 }, (_, index) => restoreItem(save.inventory?.quickSlots?.[index]));
    inventory.selectedQuickSlot = Math.max(0, Math.min(2, Number(save.inventory?.selectedQuickSlot) || 0));
    player.equippedWeapon = [...inventory.items, ...inventory.quickSlots]
      .find(item => item?.id === save.player?.equippedWeaponId) || null;

    currentMapData = targetMap;
    currentMap = targetMap.map;
    playerX = Number.isInteger(save.playerX) ? save.playerX : targetMap.points.spawn.x;
    playerY = Number.isInteger(save.playerY) ? save.playerY : targetMap.points.spawn.y;
    playerFacingX = Number.isInteger(save.playerFacingX) ? save.playerFacingX : 0;
    playerFacingY = Number.isInteger(save.playerFacingY) ? save.playerFacingY : 1;

    createMap(currentMap);
    updatePlayerPosition();
    updateHUD();
    inventory.render();
    return true;
  } catch (error) {
    console.error("Could not load saved game:", error);
    return false;
  }
}
