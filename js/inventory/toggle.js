function InventoryToggle() {
    if (player.hp <= 0) return;
    if (this.isOpen) return this.close();
    this.isOpen = true;
    const panel = document.getElementById("inventoryPanel");
    if (panel) panel.classList.toggle("open", this.isOpen);
    if (this.isOpen) this.render();
    resolveEnemyAction();
  }
