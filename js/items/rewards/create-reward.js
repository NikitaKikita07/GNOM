function createChestReward(id) {
  if (id === "vitality") return createVitalityLoot();
  if (id === "stamina") return createStaminaLoot();
  if (id === "damage") return createDamageLoot();
  if (id === "electro-sword") return createElectroSwordLoot();
  return null;
}
