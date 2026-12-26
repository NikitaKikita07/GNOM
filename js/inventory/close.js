function InventoryClose(resolveTurn = true) {
    if (!this.isOpen) return;
    this.isOpen = false;
    const panel = document.getElementById("inventoryPanel");
    if (panel) panel.classList.remove("open");
    if (resolveTurn) resolveEnemyAction();
  }
