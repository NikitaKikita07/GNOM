function showHelp(){
    console.log(`
=== УПРАВЛЕНИЕ ИГРОЙ ===
player.info()                  — Характеристики и инвентарь
player.attack(drowner)         — Атаковать врага
player.useItem(0)              — Использовать предмет
shop.info()                    — Ассортимент магазина
shop.buy(0)                    — Купить предмет
drowner.info()                 — Информация о враге
player.meditate()              — Восстановить HP и стамину
player.castSign('igni', witch) — Использовать знак
Знаки: igni, quen, axii, aard
showHelp()                     — Показать обучение
=========================
    `);
}
